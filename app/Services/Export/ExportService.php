<?php

namespace App\Services\Export;

use App\Enums\Permissions\Permission;
use App\Models\ActivityLog;
use App\Models\Comment;
use App\Models\Issue;
use App\Models\Project;
use App\Models\User;
use App\Repositories\ExportRepository;
use App\Services\ProjectService;
use BackedEnum;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\LazyCollection;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Builds the user's data exports and streams them as CSV or JSON. A dataset
 * is a name plus a lazy stream of flat rows (scalars, and lists for labels);
 * the CSV and JSON writers only ever see rows, so a new dataset is one method
 * here and one entry in DATASETS.
 */
class ExportService
{
    public const string FORMAT_CSV = 'csv';

    public const string FORMAT_JSON = 'json';

    public const string ACCOUNT = 'account';

    /** Datasets that can be downloaded on their own, in the order they are offered. */
    public const array DATASETS = ['issues', 'comments', 'activity', 'projects', 'profile'];

    public function __construct(
        protected ExportRepository $exportRepository,
        protected ProjectService $projectService,
        protected CsvWriter $csvWriter,
    ) {}

    /**
     * How many records each dataset holds for this user, shown on the cards.
     *
     * @return array{issues: int, comments: int, activity: int, projects: int}
     */
    public function counts(User $user): array
    {
        $projects = $this->projectService->getAllForUser($user->id);
        $viewable = $this->projectsWith($user, $projects, Permission::ISSUES_VIEW)->pluck('id')->all();

        return [
            'issues' => $this->exportRepository->countIssues($user, $viewable),
            'comments' => $this->exportRepository->countComments($user, $viewable),
            'activity' => $this->exportRepository->countActivity($user),
            'projects' => $projects->count(),
        ];
    }

    /**
     * Projects the user may export a whole dataset of (every issue / entry of
     * the project), as picker options.
     *
     * @return list<array{id: int, name: string, color: ?string}>
     */
    public function exportableProjects(User $user, Permission $permission = Permission::ISSUES_VIEW): array
    {
        return $this->projectsWith($user, $this->projectService->getAllForUser($user->id), $permission)
            ->map(fn (Project $project) => ['id' => $project->id, 'name' => $project->name, 'color' => $project->color])
            ->values()
            ->all();
    }

    /**
     * @param  array{project?: ?int, from?: ?string, to?: ?string}  $filters
     *
     * @throws ValidationException when the format does not suit the dataset
     */
    public function download(User $user, string $dataset, string $format, array $filters = []): StreamedResponse
    {
        if ($dataset === self::ACCOUNT && $format !== self::FORMAT_JSON) {
            throw ValidationException::withMessages(['format' => 'The full account export is JSON only.']);
        }

        $project = $this->scopedProject($user, $dataset, $filters['project'] ?? null);
        $filename = $this->filename($dataset, $format, $project);

        if ($format === self::FORMAT_CSV) {
            [$columns, $rows] = $this->table($user, $dataset, $project, $filters);

            return response()->streamDownload(
                fn () => $this->csvWriter->write($columns, $rows),
                $filename,
                ['Content-Type' => 'text/csv; charset=UTF-8'],
            );
        }

        return response()->streamDownload(
            fn () => $this->writeJson($user, $dataset, $project, $filters),
            $filename,
            ['Content-Type' => 'application/json; charset=UTF-8'],
        );
    }

    /**
     * @return array{0: list<string>, 1: iterable<array<string, mixed>>}
     */
    private function table(User $user, string $dataset, ?Project $project, array $filters): array
    {
        return match ($dataset) {
            'activity' => [self::ACTIVITY_COLUMNS, $this->activityRows($user, $project, $filters)],
            'issues' => [self::ISSUE_COLUMNS, $this->issueRows($user, $project)],
            'comments' => [self::COMMENT_COLUMNS, $this->commentRows($user)],
            'projects' => [self::PROJECT_COLUMNS, $this->projectRows($user)],
            'profile' => [self::PROFILE_COLUMNS, [$this->profileRow($user)]],
            default => throw ValidationException::withMessages(['dataset' => 'Unknown export.']),
        };
    }

    private function writeJson(User $user, string $dataset, ?Project $project, array $filters): void
    {
        $out = fopen('php://output', 'w');

        $head = [
            'exported_at' => now()->toIso8601String(),
            'dataset' => $dataset,
            'format_version' => 1,
        ];

        if ($dataset === self::ACCOUNT) {
            fwrite($out, '{'.$this->jsonPair('exported_at', $head['exported_at']).','
                .$this->jsonPair('dataset', $dataset).','
                .$this->jsonPair('format_version', 1).',"datasets":{');

            foreach (self::DATASETS as $index => $name) {
                [, $rows] = $this->table($user, $name, null, []);
                fwrite($out, ($index > 0 ? ',' : '').json_encode($name).':');
                $this->writeJsonList($out, $rows);
            }

            fwrite($out, '}}');
        } else {
            [, $rows] = $this->table($user, $dataset, $project, $filters);
            fwrite($out, '{'.$this->jsonPair('exported_at', $head['exported_at']).','
                .$this->jsonPair('dataset', $dataset).','
                .$this->jsonPair('format_version', 1).',"data":');
            $this->writeJsonList($out, $rows);
            fwrite($out, '}');
        }

        fclose($out);
    }

    /** @param  resource  $out */
    private function writeJsonList($out, iterable $rows): void
    {
        fwrite($out, '[');
        $first = true;

        foreach ($rows as $row) {
            fwrite($out, ($first ? '' : ',').json_encode($row, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE));
            $first = false;
        }

        fwrite($out, ']');
    }

    private function jsonPair(string $key, mixed $value): string
    {
        return json_encode($key).':'.json_encode($value);
    }

    /**
     * The single project an export is limited to, after checking the user may
     * read it; null exports across everything the user can see.
     */
    private function scopedProject(User $user, string $dataset, ?int $projectId): ?Project
    {
        if ($projectId === null || ! in_array($dataset, ['activity', 'issues'], true)) {
            return null;
        }

        $project = $this->projectService->getAllForUser($user->id)->firstWhere('id', $projectId);

        $permission = $dataset === 'issues' ? Permission::ISSUES_VIEW : Permission::PROJECT_VIEW;

        if (! $project || ! $project->hasPermission($user, $permission)) {
            throw ValidationException::withMessages(['project' => 'You cannot export that project.']);
        }

        return $project;
    }

    /** @return Collection<int, Project> */
    private function projectsWith(User $user, Collection $projects, Permission $permission): Collection
    {
        return $projects->filter(fn (Project $project) => $project->hasPermission($user, $permission));
    }

    private function filename(string $dataset, string $format, ?Project $project): string
    {
        $parts = ['orbit', $dataset];

        if ($project) {
            $parts[] = $project->slug ?: 'project-'.$project->id;
        }

        $parts[] = now()->format('Y-m-d');

        return preg_replace('/[^A-Za-z0-9._-]+/', '-', implode('-', $parts)).'.'.$format;
    }

    private function parse(?string $value): ?Carbon
    {
        return $value ? Carbon::parse($value) : null;
    }

    // ---- Datasets -------------------------------------------------------

    public const array ACTIVITY_COLUMNS = ['id', 'created_at', 'project', 'issue_number', 'user', 'body'];

    public const array ISSUE_COLUMNS = [
        'number', 'project', 'title', 'description', 'type', 'status', 'status_category', 'priority',
        'labels', 'assignee', 'creator', 'parent_number', 'start_date', 'end_date', 'created_at', 'updated_at',
    ];

    public const array COMMENT_COLUMNS = ['id', 'created_at', 'project', 'issue_number', 'body'];

    public const array PROJECT_COLUMNS = ['id', 'name', 'role', 'description'];

    public const array PROFILE_COLUMNS = ['id', 'name', 'email', 'github_username', 'created_at'];

    private function activityRows(User $user, ?Project $project, array $filters): LazyCollection
    {
        return $this->exportRepository
            ->activity($user, $project, $this->parse($filters['from'] ?? null), $this->parse($filters['to'] ?? null)?->endOfDay())
            ->map(fn (ActivityLog $log) => [
                'id' => $log->id,
                'created_at' => $log->created_at?->toIso8601String(),
                'project' => $log->project?->name,
                'issue_number' => $log->issue?->number,
                'user' => $log->user?->name,
                'body' => $log->body,
            ]);
    }

    private function issueRows(User $user, ?Project $project): LazyCollection
    {
        $projectIds = $project
            ? [$project->id]
            : $this->projectsWith($user, $this->projectService->getAllForUser($user->id), Permission::ISSUES_VIEW)->pluck('id')->all();

        return $this->exportRepository->issues($user, $projectIds, $project === null)
            ->map(function (Issue $issue) {
                $category = $issue->workflowStatus?->category;

                return [
                    'number' => $issue->number,
                    'project' => $issue->project?->name,
                    'title' => $issue->title,
                    'description' => $issue->description,
                    'type' => $issue->issueType?->name,
                    'status' => $issue->workflowStatus?->name,
                    'status_category' => $category instanceof BackedEnum ? $category->value : $category,
                    'priority' => $issue->priority?->name,
                    'labels' => $issue->labelNames(),
                    'assignee' => $issue->assignee?->name,
                    'creator' => $issue->creator?->name,
                    'parent_number' => $issue->parent?->number,
                    'start_date' => $issue->start_date,
                    'end_date' => $issue->end_date,
                    'created_at' => $issue->created_at?->toIso8601String(),
                    'updated_at' => $issue->updated_at?->toIso8601String(),
                ];
            });
    }

    private function commentRows(User $user): LazyCollection
    {
        $projectIds = $this->projectsWith($user, $this->projectService->getAllForUser($user->id), Permission::ISSUES_VIEW)->pluck('id')->all();

        return $this->exportRepository->comments($user, $projectIds)
            ->map(fn (Comment $comment) => [
                'id' => $comment->id,
                'created_at' => $comment->created_at?->toIso8601String(),
                'project' => $comment->issue?->project?->name,
                'issue_number' => $comment->issue?->number,
                'body' => $comment->body,
            ]);
    }

    private function projectRows(User $user): Collection
    {
        return $this->projectService->getAllForUser($user->id)->map(fn (Project $project) => [
            'id' => $project->id,
            'name' => $project->name,
            'role' => $project->roleOf($user),
            'description' => $project->description,
        ])->values();
    }

    private function profileRow(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'github_username' => $user->github_username,
            'created_at' => $user->created_at?->toIso8601String(),
        ];
    }
}
