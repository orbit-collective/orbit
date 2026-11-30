<?php

namespace App\Http\Controllers;

use App\Services\Export\ExportService;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ExportController extends Controller
{
    public function __construct(protected ExportService $exportService) {}

    /**
     * Streams one dataset (or the whole account as JSON) as a download. It is
     * a plain GET so a download button, a link and the browser's own "save
     * as" all work; the service checks the person may read the project asked
     * for, and only ever exports what they could already see in the app.
     */
    public function show(Request $request, string $dataset): StreamedResponse
    {
        abort_unless(in_array($dataset, [...ExportService::DATASETS, ExportService::ACCOUNT], true), 404);

        $filters = $request->validate([
            'format' => ['nullable', Rule::in([ExportService::FORMAT_CSV, ExportService::FORMAT_JSON])],
            'project' => ['nullable', 'integer'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $format = $filters['format'] ?? ($dataset === ExportService::ACCOUNT ? ExportService::FORMAT_JSON : ExportService::FORMAT_CSV);

        return $this->exportService->download($request->user(), $dataset, $format, $filters);
    }
}
