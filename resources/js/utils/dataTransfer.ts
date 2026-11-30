import { ExportDataset, ExportFormat } from '@/types/DataTransfer';

interface ExportOptions {
    format?: ExportFormat;
    project?: number | null;
    from?: string;
    to?: string;
}

/** The URL of an export download; only the options that are set reach the query string. */
export function exportUrl(
    dataset: ExportDataset,
    { format, project, from, to }: ExportOptions = {},
): string {
    const params = new URLSearchParams();

    if (format) params.set('format', format);
    if (project) params.set('project', String(project));
    if (from) params.set('from', from);
    if (to) params.set('to', to);

    const query = params.toString();

    return `/export/${dataset}${query ? `?${query}` : ''}`;
}

/** The file name the server put in Content-Disposition, if it sent one. */
export function filenameFromDisposition(
    header: string | undefined | null,
): string | null {
    const match = header?.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);

    return match ? decodeURIComponent(match[1]) : null;
}

/** Saves a blob as a file through a temporary link (what a download button does). */
export function saveBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Human size of a file: 812 B, 12.4 KB, 1.2 MB. */
export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** The columns an import understands, with one example row, as a CSV the person can fill in. */
export const ISSUE_IMPORT_TEMPLATE =
    'title,description,type,status,priority,labels,assignee,start_date,end_date\n' +
    '"Fix the login bug","Users cannot sign in with a saved password",Task,todo,High,"bug; auth",,2026-01-05,2026-01-12\n';
