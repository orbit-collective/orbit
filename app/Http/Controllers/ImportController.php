<?php

namespace App\Http\Controllers;

use App\Models\Issue;
use App\Services\Import\IssueFileImportService;
use App\Services\ProjectService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ImportController extends Controller
{
    public function __construct(
        protected IssueFileImportService $importService,
        protected ProjectService $projectService,
    ) {}

    /** Reads the file and reports what an import would do, writing nothing. */
    public function preview(Request $request): JsonResponse
    {
        [$project, $file] = $this->resolve($request);

        return response()->json($this->importService->preview($project, $file));
    }

    public function store(Request $request): JsonResponse
    {
        [$project, $file] = $this->resolve($request);

        return response()->json($this->importService->import($project, $request->user(), $file));
    }

    private function resolve(Request $request): array
    {
        $data = $request->validate([
            'project_id' => ['required', 'integer', 'exists:projects,id'],
            'file' => ['required', 'file', 'max:5120', 'extensions:csv,txt,json'],
        ]);

        $project = $this->projectService->findById($data['project_id']);

        $this->authorize('create', [Issue::class, $project]);

        return [$project, $request->file('file')];
    }
}
