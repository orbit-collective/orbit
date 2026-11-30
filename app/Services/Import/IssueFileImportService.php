<?php

namespace App\Services\Import;

use App\Models\IssueType;
use App\Models\Project;
use App\Models\User;
use App\Services\IssueService;
use App\Services\IssueTypeService;
use App\Services\LabelService;
use App\Services\PriorityService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Validation\ValidationException;
use Throwable;

/**
 * Imports issues from a CSV or JSON file into one project: the formats Orbit's
 * own issue export writes, or any sheet with a `title` column. A file is first
 * analysed (nothing is written) so the person can review what would happen,
 * then imported by running the very same analysis again, so the preview and
 * the result can never disagree.
 *
 * Only a missing title or a bad date makes a row fail. A type, status,
 * priority, label or assignee Orbit does not know is dropped with a warning
 * and the issue still comes in on the project's defaults.
 */
class IssueFileImportService
{
    public const int MAX_ROWS = 1000;

    public const int PREVIEW_ROWS = 8;

    public const int MAX_MESSAGES = 50;

    private const array ALIASES = [
        'title' => ['title', 'summary', 'name', 'subject'],
        'description' => ['description', 'body', 'details'],
        'type' => ['type', 'issue_type'],
        'status' => ['status', 'state'],
        'priority' => ['priority'],
        'labels' => ['labels', 'label', 'tags'],
        'assignee' => ['assignee', 'assigned_to', 'assignee_email'],
        'start_date' => ['start_date', 'start'],
        'end_date' => ['end_date', 'due_date', 'due', 'deadline'],
    ];

    public function __construct(
        protected IssueService $issueService,
        protected IssueTypeService $issueTypeService,
        protected LabelService $labelService,
        protected PriorityService $priorityService,
    ) {}

    /**
     * @return array{format: string, total: int, ready: int, warnings: int, failed: int, rows: list<array<string, mixed>>, messages: list<array{row: int, level: string, message: string}>, truncated: bool}
     */
    public function preview(Project $project, UploadedFile $file): array
    {
        $analysis = $this->analyse($project, $file);

        return [
            'format' => $analysis['format'],
            'total' => count($analysis['rows']),
            'ready' => collect($analysis['rows'])->where('ok', true)->count(),
            'warnings' => collect($analysis['rows'])->where('ok', true)->filter(fn (array $row) => $row['warnings'] !== [])->count(),
            'failed' => collect($analysis['rows'])->where('ok', false)->count(),
            'rows' => collect($analysis['rows'])->take(self::PREVIEW_ROWS)->map(fn (array $row) => [
                'row' => $row['row'],
                'ok' => $row['ok'],
                'title' => $row['preview']['title'],
                'type' => $row['preview']['type'],
                'status' => $row['preview']['status'],
                'priority' => $row['preview']['priority'],
                'labels' => $row['preview']['labels'],
                'assignee' => $row['preview']['assignee'],
            ])->values()->all(),
            'messages' => collect($analysis['rows'])
                ->flatMap(fn (array $row) => array_merge(
                    array_map(fn (string $m) => ['row' => $row['row'], 'level' => 'error', 'message' => $m], $row['errors']),
                    array_map(fn (string $m) => ['row' => $row['row'], 'level' => 'warning', 'message' => $m], $row['warnings']),
                ))
                ->take(self::MAX_MESSAGES)
                ->values()
                ->all(),
            'truncated' => $analysis['truncated'],
        ];
    }

    /**
     * @return array{imported: int, failed: int, messages: list<array{row: int, level: string, message: string}>}
     */
    public function import(Project $project, User $importedBy, UploadedFile $file): array
    {
        $analysis = $this->analyse($project, $file);

        $imported = 0;
        $failed = 0;
        $messages = [];

        foreach ($analysis['rows'] as $row) {
            if (! $row['ok']) {
                $failed++;
                $messages[] = ['row' => $row['row'], 'level' => 'error', 'message' => $row['errors'][0] ?? ''];

                continue;
            }

            try {
                $this->issueService->importIssue($row['data'], $importedBy);
                $imported++;
            } catch (Throwable $e) {
                $failed++;
                $messages[] = ['row' => $row['row'], 'level' => 'error', 'message' => $e->getMessage()];
            }
        }

        return [
            'imported' => $imported,
            'failed' => $failed,
            'messages' => array_slice($messages, 0, self::MAX_MESSAGES),
        ];
    }

    /**
     * @return array{format: string, truncated: bool, rows: list<array<string, mixed>>}
     */
    private function analyse(Project $project, UploadedFile $file): array
    {
        [$format, $records, $truncated] = $this->read($file);

        $context = $this->context($project);
        $rows = [];

        foreach ($records as $index => $record) {
            $rows[] = $this->analyseRow($project, $context, $index + 1, $this->normalise($record));
        }

        return ['format' => $format, 'truncated' => $truncated, 'rows' => $rows];
    }

    /**
     * @return array{0: string, 1: list<array<string, mixed>>, 2: bool}
     */
    private function read(UploadedFile $file): array
    {
        $contents = (string) file_get_contents($file->getRealPath());
        $contents = preg_replace('/^\xEF\xBB\xBF/', '', $contents) ?? '';

        if (trim($contents) === '') {
            throw ValidationException::withMessages(['file' => 'The file is empty.']);
        }

        $isJson = in_array(strtolower($file->getClientOriginalExtension()), ['json'], true)
            || in_array($contents[0], ['{', '['], true);

        [$format, $records] = $isJson
            ? ['json', $this->readJson($contents)]
            : ['csv', $this->readCsv($contents)];

        if ($records === []) {
            throw ValidationException::withMessages(['file' => 'The file has no rows to import.']);
        }

        return [$format, array_slice($records, 0, self::MAX_ROWS), count($records) > self::MAX_ROWS];
    }

    /** @return list<array<string, mixed>> */
    private function readJson(string $contents): array
    {
        $decoded = json_decode($contents, true);

        if (! is_array($decoded)) {
            throw ValidationException::withMessages(['file' => 'The file is not valid JSON.']);
        }

        // A plain list, Orbit's `{data: [...]}` or the full account export.
        $list = array_is_list($decoded)
            ? $decoded
            : ($decoded['data'] ?? $decoded['datasets']['issues'] ?? $decoded['issues'] ?? null);

        if (! is_array($list)) {
            throw ValidationException::withMessages(['file' => 'No list of issues was found in the JSON file.']);
        }

        return array_values(array_filter($list, 'is_array'));
    }

    /** @return list<array<string, mixed>> */
    private function readCsv(string $contents): array
    {
        $stream = fopen('php://temp', 'r+');
        fwrite($stream, $contents);
        rewind($stream);

        $firstLine = strtok($contents, "\n") ?: '';
        $delimiter = substr_count($firstLine, ';') > substr_count($firstLine, ',') ? ';' : ',';

        $header = fgetcsv($stream, null, $delimiter, '"', '');

        if (! $header) {
            throw ValidationException::withMessages(['file' => 'The file has no header row.']);
        }

        $header = array_map(fn ($name) => $this->normaliseKey((string) $name), $header);
        $records = [];

        while (($line = fgetcsv($stream, null, $delimiter, '"', '')) !== false) {
            if ($line === [null] || count(array_filter($line, fn ($cell) => trim((string) $cell) !== '')) === 0) {
                continue;
            }

            $records[] = array_combine($header, array_pad(array_slice($line, 0, count($header)), count($header), null));
        }

        fclose($stream);

        return $records;
    }

    private function normaliseKey(string $key): string
    {
        return trim(preg_replace('/[\s-]+/', '_', mb_strtolower(trim($key))) ?? '', '_');
    }

    /**
     * Maps a raw record to the known fields (by their aliases) with trimmed
     * text, undoing the apostrophe the CSV export puts in front of a cell that
     * starts like a formula.
     *
     * @param  array<string, mixed>  $record
     * @return array<string, mixed>
     */
    private function normalise(array $record): array
    {
        $record = collect($record)->mapWithKeys(fn ($value, $key) => [$this->normaliseKey((string) $key) => $value]);
        $fields = [];

        foreach (self::ALIASES as $field => $aliases) {
            $value = null;

            foreach ($aliases as $alias) {
                if ($record->has($alias) && $record->get($alias) !== null && $record->get($alias) !== '' && $record->get($alias) !== []) {
                    $value = $record->get($alias);

                    break;
                }
            }

            $fields[$field] = is_string($value) ? $this->unescapeCell($value) : $value;
        }

        return $fields;
    }

    private function unescapeCell(string $value): string
    {
        $value = trim($value);

        return preg_match("/^'[=+\-@]/", $value) ? substr($value, 1) : $value;
    }

    /**
     * Everything that has to be looked up per project, read once per run.
     *
     * @return array{types: Collection<string, IssueType>, defaultType: IssueType, priorities: Collection<string, string>, labels: Collection<string, string>, members: Collection<int, array{id: int, name: string, email: string}>, statuses: array<int, Collection>}
     */
    private function context(Project $project): array
    {
        $this->labelService->ensureSystemLabels($project);
        $this->priorityService->ensureSystemPriorities($project);
        $this->issueTypeService->ensureSystemIssueTypes($project);

        return [
            'types' => $this->issueTypeService->getIssueTypes($project)->keyBy(fn (IssueType $type) => mb_strtolower($type->name)),
            'defaultType' => $this->issueTypeService->defaultIssueType($project),
            'priorities' => $this->priorityService->getPriorities($project)->mapWithKeys(fn ($priority) => [mb_strtolower($priority->name) => $priority->name]),
            'labels' => $this->labelService->getLabels($project)->mapWithKeys(fn ($label) => [mb_strtolower($label->name) => $label->name]),
            'members' => $project->users()->get(['users.id', 'users.name', 'users.email'])
                ->map(fn (User $user) => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email]),
            'statuses' => [],
        ];
    }

    /**
     * @param  array<string, mixed>  $context
     * @param  array<string, mixed>  $fields
     * @return array{row: int, ok: bool, errors: list<string>, warnings: list<string>, data: array<string, mixed>, preview: array<string, mixed>}
     */
    private function analyseRow(Project $project, array &$context, int $row, array $fields): array
    {
        $errors = [];
        $warnings = [];

        $title = trim((string) ($fields['title'] ?? ''));

        if ($title === '') {
            $errors[] = 'The title is missing.';
        } elseif (mb_strlen($title) > 255) {
            $errors[] = 'The title is longer than 255 characters.';
        }

        $data = ['title' => $title, 'project_id' => $project->id];

        if (($fields['description'] ?? null) !== null) {
            $data['description'] = (string) $fields['description'];
        }

        // Type first: the status is a node of that type's own workflow.
        $type = $context['defaultType'];

        if (($fields['type'] ?? null) !== null) {
            $found = $context['types']->get(mb_strtolower((string) $fields['type']));
            $found ? $type = $found : $warnings[] = "Unknown type \"{$fields['type']}\", the default type is used.";
        }

        $data['issue_type_id'] = $type->id;
        $status = $this->resolveStatus($context, $type, $fields['status'] ?? null, $warnings);

        if ($status) {
            $data['workflow_status_id'] = $status->id;
        }

        $priority = null;

        if (($fields['priority'] ?? null) !== null) {
            $priority = $context['priorities']->get(mb_strtolower((string) $fields['priority']));
            $priority ? $data['priority'] = $priority : $warnings[] = "Unknown priority \"{$fields['priority']}\", the project default is used.";
        }

        $labels = [];

        foreach ($this->labelNames($fields['labels'] ?? null) as $name) {
            $label = $context['labels']->get(mb_strtolower($name));
            $label ? $labels[] = $label : $warnings[] = "Unknown label \"$name\" was skipped.";
        }

        if ($labels !== []) {
            $data['labels'] = array_values(array_unique($labels));
        }

        $assignee = null;

        if (($fields['assignee'] ?? null) !== null) {
            $needle = mb_strtolower(trim((string) $fields['assignee']));
            $assignee = $context['members']->first(
                fn (array $member) => mb_strtolower($member['email']) === $needle || mb_strtolower($member['name']) === $needle,
            );
            $assignee ? $data['assignee_id'] = $assignee['id'] : $warnings[] = "\"{$fields['assignee']}\" is not a member of this project, the issue stays unassigned.";
        }

        foreach (['start_date', 'end_date'] as $field) {
            if (($fields[$field] ?? null) === null) {
                continue;
            }

            try {
                $data[$field] = Carbon::parse((string) $fields[$field])->format('Y-m-d');
            } catch (Throwable) {
                $errors[] = "\"{$fields[$field]}\" is not a valid date.";
            }
        }

        if (isset($data['start_date'], $data['end_date']) && $data['end_date'] < $data['start_date']) {
            $errors[] = 'The end date is before the start date.';
        }

        return [
            'row' => $row,
            'ok' => $errors === [],
            'errors' => $errors,
            'warnings' => $warnings,
            'data' => $data,
            'preview' => [
                'title' => $title,
                'type' => $type->name,
                'status' => $status?->name,
                'priority' => $priority,
                'labels' => $labels,
                'assignee' => $assignee['name'] ?? null,
            ],
        ];
    }

    /**
     * A status named in the file, or one of the categories (todo, in_progress,
     * done), resolved inside the type's own workflow; otherwise the type's
     * starting status.
     *
     * @param  array<string, mixed>  $context
     * @param  list<string>  $warnings
     */
    private function resolveStatus(array &$context, IssueType $type, mixed $requested, array &$warnings): mixed
    {
        $statuses = $context['statuses'][$type->id] ??= $type->statuses()->get();

        if ($requested !== null) {
            $needle = mb_strtolower(trim((string) $requested));
            $found = $statuses->first(fn ($status) => mb_strtolower($status->name) === $needle)
                ?? $statuses->sortBy('sort_order')->first(fn ($status) => $status->category->value === str_replace(' ', '_', $needle));

            if ($found) {
                return $found;
            }

            $warnings[] = "Unknown status \"$requested\", the starting status is used.";
        }

        return $this->issueTypeService->startingStatusFor($type);
    }

    /** @return list<string> */
    private function labelNames(mixed $value): array
    {
        $names = is_array($value) ? $value : (preg_split('/[;,|]/', (string) $value) ?: []);

        return array_values(array_filter(array_map(fn ($name) => trim((string) $name), $names), fn (string $name) => $name !== ''));
    }
}
