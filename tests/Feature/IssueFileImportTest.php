<?php

use App\Models\ActivityLog;
use App\Models\Issue;
use App\Models\Label;
use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withHeader('Accept', 'application/json');
    $this->user = User::factory()->create();
    $this->project = Project::factory()->create();
    addProjectMember($this->project, $this->user->id, 'member');
});

function csvUpload(string $contents, string $name = 'issues.csv'): UploadedFile
{
    return UploadedFile::fake()->createWithContent($name, $contents);
}

test('the preview reports what would happen and writes nothing', function () {
    $csv = "title,priority,assignee\nFirst,High,\nSecond,Bogus,\n,Low,\n";

    $response = $this->actingAs($this->user)->post('/import/issues/preview', [
        'project_id' => $this->project->id,
        'file' => csvUpload($csv),
    ]);

    $response->assertOk()->assertJson([
        'format' => 'csv',
        'total' => 3,
        'ready' => 2,
        'warnings' => 1,
        'failed' => 1,
    ]);
    expect($response->json('rows.0.title'))->toBe('First')
        ->and(collect($response->json('messages'))->pluck('level')->all())->toContain('error', 'warning')
        ->and(Issue::query()->where('project_id', $this->project->id)->count())->toBe(0);
});

test('importing creates the valid rows, numbered in the project, with an activity entry', function () {
    $csv = "\xEF\xBB\xBFTitle;Description;Priority;Status;Labels\nAlpha;First one;High;done;\nBeta;;;;\n";

    $this->actingAs($this->user)->post('/import/issues', [
        'project_id' => $this->project->id,
        'file' => csvUpload($csv),
    ])->assertOk()->assertJson(['imported' => 2, 'failed' => 0]);

    $alpha = Issue::query()->where('title', 'Alpha')->first();

    expect($alpha->project_id)->toBe($this->project->id)
        ->and($alpha->user_id)->toBe($this->user->id)
        ->and($alpha->priority?->name)->toBe('High')
        ->and($alpha->workflowStatus->category->value)->toBe('done')
        ->and(Issue::query()->where('title', 'Beta')->first()->number)->toBe($alpha->number + 1)
        ->and(ActivityLog::query()->where('issue_id', $alpha->id)->where('body', 'like', 'Imported%')->exists())->toBeTrue();
});

test('known labels and members are matched case-insensitively, unknown ones warn', function () {
    $member = User::factory()->create(['name' => 'Ada Lovelace', 'email' => 'ada@example.com']);
    addProjectMember($this->project, $member->id, 'member');
    $this->actingAs($this->user)->post('/import/issues/preview', [
        'project_id' => $this->project->id,
        'file' => csvUpload("title\nx\n"),
    ]);
    $label = Label::query()->where('project_id', $this->project->id)->first();

    $csv = "title,labels,assignee\nOne,\"{$label->name}; nope\",ADA@example.com\n";

    $response = $this->actingAs($this->user)->post('/import/issues', [
        'project_id' => $this->project->id,
        'file' => csvUpload($csv),
    ])->assertJson(['imported' => 1]);

    $issue = Issue::query()->where('title', 'One')->first();

    expect($issue->assignee_id)->toBe($member->id)
        ->and($issue->labelNames())->toBe([$label->name]);
});

test('an orbit json export imports back, from a list or its data wrapper', function () {
    $rows = [['title' => 'From JSON', 'type' => 'Task', 'start_date' => '2026-01-02', 'end_date' => '2026-01-05']];

    foreach ([$rows, ['dataset' => 'issues', 'data' => $rows], ['datasets' => ['issues' => $rows]]] as $payload) {
        $this->actingAs($this->user)->post('/import/issues', [
            'project_id' => $this->project->id,
            'file' => csvUpload(json_encode($payload), 'issues.json'),
        ])->assertOk()->assertJson(['imported' => 1]);
    }

    expect(Issue::query()->where('title', 'From JSON')->count())->toBe(3);
});

test('a bad date or an end before the start fails only that row', function () {
    $csv = "title,start_date,end_date\nBad,not-a-date,\nBackwards,2026-05-10,2026-05-01\nFine,2026-05-01,2026-05-10\n";

    $this->actingAs($this->user)->post('/import/issues', [
        'project_id' => $this->project->id,
        'file' => csvUpload($csv),
    ])->assertJson(['imported' => 1, 'failed' => 2]);
});

test('formula apostrophes written by the export are undone', function () {
    $this->actingAs($this->user)->post('/import/issues', [
        'project_id' => $this->project->id,
        'file' => csvUpload("title\n'=1+1\n"),
    ])->assertJson(['imported' => 1]);

    expect(Issue::query()->where('project_id', $this->project->id)->first()->title)->toBe('=1+1');
});

test('an empty or malformed file is a validation error', function () {
    foreach (['', '{broken', "title\n"] as $contents) {
        $this->actingAs($this->user)->post('/import/issues/preview', [
            'project_id' => $this->project->id,
            'file' => csvUpload($contents, str_starts_with($contents, '{') ? 'x.json' : 'x.csv'),
        ])->assertStatus(422)->assertJsonValidationErrors('file');
    }
});

test('only csv, txt and json files up to 5 MB are accepted', function () {
    $this->actingAs($this->user)->post('/import/issues/preview', [
        'project_id' => $this->project->id,
        'file' => UploadedFile::fake()->create('x.exe', 1),
    ])->assertJsonValidationErrors('file');

    $this->actingAs($this->user)->post('/import/issues/preview', [
        'project_id' => $this->project->id,
        'file' => UploadedFile::fake()->create('big.csv', 6000),
    ])->assertJsonValidationErrors('file');
});

test('a viewer cannot import and a non-member cannot either', function () {
    $viewer = User::factory()->create();
    addProjectMember($this->project, $viewer->id, 'viewer');

    foreach ([$viewer, User::factory()->create()] as $person) {
        $this->actingAs($person)->post('/import/issues', [
            'project_id' => $this->project->id,
            'file' => csvUpload("title\nNope\n"),
        ])->assertForbidden();
    }

    expect(Issue::query()->where('title', 'Nope')->exists())->toBeFalse();
});

test('a file over the row cap is cut and flagged', function () {
    $csv = "title\n".implode("\n", array_map(fn ($i) => "Row $i", range(1, 1001)));

    $this->actingAs($this->user)->post('/import/issues/preview', [
        'project_id' => $this->project->id,
        'file' => csvUpload($csv),
    ])->assertJson(['total' => 1000, 'truncated' => true]);
});
