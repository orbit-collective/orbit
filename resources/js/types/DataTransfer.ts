export type ExportFormat = 'csv' | 'json';

/** The downloads `GET /export/{dataset}` serves (`account` is the whole bundle, JSON only). */
export type ExportDataset =
    | 'issues'
    | 'comments'
    | 'activity'
    | 'projects'
    | 'profile'
    | 'account';

export type ExportCounts = Record<
    'issues' | 'comments' | 'activity' | 'projects',
    number
>;

/** A project that can be picked as the scope of an export or the target of an import. */
export interface TransferProject {
    id: number;
    name: string;
    color: string | null;
}

interface ImportPreviewRow {
    row: number;
    ok: boolean;
    title: string;
    type: string | null;
    status: string | null;
    priority: string | null;
    labels: string[];
    assignee: string | null;
}

export interface ImportMessage {
    row: number;
    level: 'error' | 'warning';
    message: string;
}

export interface ImportPreview {
    format: 'csv' | 'json';
    total: number;
    ready: number;
    warnings: number;
    failed: number;
    rows: ImportPreviewRow[];
    messages: ImportMessage[];
    truncated: boolean;
}

export interface ImportResult {
    imported: number;
    failed: number;
    messages: ImportMessage[];
}
