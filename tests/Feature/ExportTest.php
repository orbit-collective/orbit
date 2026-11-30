<?php

use App\Models\ActivityLog;
use App\Models\Comment;
use App\Models\Issue;
use App\Models\Project;
use App\Models\User;
use App\Services\Export\CsvWriter;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withoutVite();
    $this->user = User::factory()->create();
    $this->project = Project::factory()->create();
    addProjectMember($this->project, $this->user->id, 'member');
});

function csvRows(string $csv): array
{
    $lines = array_values(array_filter(str_getcsv(ltrim($csv, "\xEF\xBB\xBF"), "\n", '"', '')));

    return array_map(fn ($line) => str_getcsv($line, ',', '"', ''), $lines);
}

test('the export tab renders its counts and the projects it can use', function () {
    ActivityLog::factory()->create(['user_id' => $this->user->id, 'project_id' => $this->project->id]);

    $this->actingAs($this->user)->get('/settings/export')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Settings/Export')
            ->where('exportCounts.activity', 1)
            ->where('exportCounts.projects', 1)
            ->has('exportProjects', 1)
            ->has('importProjects', 1)
        );
});

test('a viewer is not offered a project to import into', function () {
    $viewer = User::factory()->create();
    addProjectMember($this->project, $viewer->id, 'viewer');

    $this->actingAs($viewer)->get('/settings/export')
        ->assertInertia(fn ($page) => $page->has('importProjects', 0));
});

test('exports need a signed in user', function () {
    $this->getJson('/export/activity')->assertUnauthorized();
});

test('an unknown dataset is a 404', function () {
    $this->actingAs($this->user)->get('/export/secrets')->assertNotFound();
});

test('the activity export is csv with only the user\'s own entries by default', function () {
    ActivityLog::factory()->create(['user_id' => $this->user->id, 'project_id' => $this->project->id, 'body' => 'Mine']);
    ActivityLog::factory()->create(['user_id' => User::factory()->create()->id, 'project_id' => $this->project->id, 'body' => 'Theirs']);

    $response = $this->actingAs($this->user)->get('/export/activity');

    $response->assertOk();
    expect($response->headers->get('content-disposition'))->toContain('orbit-activity-')->toContain('.csv');

    $content = $response->streamedContent();
    expect($content)->toStartWith("\xEF\xBB\xBF")->toContain('Mine')->not->toContain('Theirs');
});

test('a project activity export includes everyone\'s entries and respects the date range', function () {
    $other = User::factory()->create();
    ActivityLog::factory()->create(['user_id' => $other->id, 'project_id' => $this->project->id, 'body' => 'Recent', 'created_at' => now()]);
    ActivityLog::factory()->create(['user_id' => $other->id, 'project_id' => $this->project->id, 'body' => 'Ancient', 'created_at' => now()->subYear()]);

    $content = $this->actingAs($this->user)
        ->get('/export/activity?project='.$this->project->id.'&from='.now()->subDay()->toDateString())
        ->streamedContent();

    expect($content)->toContain('Recent')->not->toContain('Ancient');
});

test('exporting a project the user is not a member of is refused', function () {
    $stranger = Project::factory()->create();

    $this->actingAs($this->user)->getJson('/export/activity?project='.$stranger->id)
        ->assertStatus(422)->assertJsonValidationErrors('project');
});

test('the issue export holds issues the user created or is assigned to, with labels as a list in json', function () {
    $mine = Issue::factory()->create(['project_id' => $this->project->id, 'user_id' => $this->user->id, 'title' => 'Mine issue']);
    Issue::factory()->create(['project_id' => $this->project->id, 'user_id' => User::factory()->create()->id, 'title' => 'Unrelated']);

    $response = $this->actingAs($this->user)->get('/export/issues?format=json');
    $payload = json_decode($response->streamedContent(), true);

    expect($payload['dataset'])->toBe('issues')
        ->and(collect($payload['data'])->pluck('title')->all())->toBe(['Mine issue'])
        ->and($payload['data'][0]['number'])->toBe($mine->number)
        ->and($payload['data'][0]['labels'])->toBeArray();
});

test('a whole project can be exported as issues', function () {
    Issue::factory()->count(2)->create(['project_id' => $this->project->id, 'user_id' => User::factory()->create()->id]);

    $rows = csvRows($this->actingAs($this->user)->get('/export/issues?project='.$this->project->id)->streamedContent());

    expect($rows)->toHaveCount(3)->and($rows[0])->toContain('title', 'status', 'priority');
});

test('the comment export only has the user\'s own comments', function () {
    $issue = Issue::factory()->create(['project_id' => $this->project->id]);
    Comment::factory()->create(['issue_id' => $issue->id, 'user_id' => $this->user->id, 'body' => 'My words']);
    Comment::factory()->create(['issue_id' => $issue->id, 'user_id' => User::factory()->create()->id, 'body' => 'Other words']);

    $content = $this->actingAs($this->user)->get('/export/comments')->streamedContent();

    expect($content)->toContain('My words')->not->toContain('Other words');
});

test('the full account export is one json document and refuses csv', function () {
    $payload = json_decode($this->actingAs($this->user)->get('/export/account')->streamedContent(), true);

    expect($payload['datasets'])->toHaveKeys(['issues', 'comments', 'activity', 'projects', 'profile'])
        ->and($payload['datasets']['profile'][0]['email'])->toBe($this->user->email)
        ->and($payload['datasets']['profile'][0])->not->toHaveKey('password');

    $this->actingAs($this->user)->getJson('/export/account?format=csv')->assertStatus(422)->assertJsonValidationErrors('format');
});

test('csv cells that look like formulas are neutralised', function () {
    $writer = new CsvWriter;

    expect($writer->cell('=SUM(A1)'))->toBe("'=SUM(A1)")
        ->and($writer->cell('@cmd'))->toBe("'@cmd")
        ->and($writer->cell('plain'))->toBe('plain')
        ->and($writer->cell(['a', 'b']))->toBe('a; b')
        ->and($writer->cell(null))->toBe('');
});
