import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { ImportPreview, ImportResult } from '@/types/DataTransfer';
import IssueImportPanel from './IssueImportPanel';

vi.mock('@inertiajs/react', () => ({
    Link: ({ href, children }: { href: string; children: React.ReactNode }) => (
        <a href={href}>{children}</a>
    ),
}));

const flow = {
    phase: 'empty',
    file: null as File | null,
    preview: null as ImportPreview | null,
    result: null as ImportResult | null,
    projectId: 1 as number | null,
    setProjectId: vi.fn(),
    choose: vi.fn(),
    confirm: vi.fn(),
    reset: vi.fn(),
};
vi.mock('@/hooks/useIssueImport', () => ({ useIssueImport: () => flow }));

const saveBlob = vi.fn();
vi.mock('@/utils/dataTransfer', async (original) => ({
    ...(await original<typeof import('@/utils/dataTransfer')>()),
    saveBlob: (...args: unknown[]) => saveBlob(...args),
}));

const projects = [
    { id: 1, name: 'Roadmap', color: null },
    { id: 2, name: 'Website', color: '#22c55e' },
];

const row = (n: number, over: object = {}) => ({
    row: n,
    ok: true,
    title: `Issue ${n}`,
    type: 'Task',
    status: 'To do',
    priority: 'High',
    labels: [],
    assignee: 'Ada',
    ...over,
});

const preview: ImportPreview = {
    format: 'csv',
    total: 10,
    ready: 8,
    warnings: 1,
    failed: 2,
    truncated: true,
    rows: [
        row(1),
        row(2, {
            ok: false,
            title: '',
            status: null,
            priority: null,
            assignee: null,
        }),
    ],
    messages: [
        { row: 2, level: 'error', message: 'The title is missing.' },
        { row: 1, level: 'warning', message: 'Unknown label "x" was skipped.' },
    ],
};

const reviewing = (over: Partial<typeof flow> = {}) =>
    Object.assign(flow, {
        phase: 'review',
        file: new File(['x'], 'issues.csv'),
        preview,
        ...over,
    });

beforeEach(() => {
    vi.clearAllMocks();
    Object.assign(flow, {
        phase: 'empty',
        file: null,
        preview: null,
        result: null,
        projectId: 1,
    });
});

describe('IssueImportPanel', () => {
    test('says so when there is no project to import into', () => {
        render(<IssueImportPanel projects={[]} />);

        expect(
            screen.getByText(
                /do not have a project where you can create issues/,
            ),
        ).toBeInTheDocument();
    });

    test('starts at the first step with the drop zone, the project and the known columns', () => {
        render(<IssueImportPanel projects={projects} />);

        expect(
            screen.getByRole('listitem', { current: 'step' }),
        ).toHaveTextContent('Choose a file');
        expect(
            screen.getByText('Drop a file here, or click to browse'),
        ).toBeInTheDocument();
        expect(screen.getByRole('radio', { name: 'Roadmap' })).toBeChecked();
        expect(screen.getByText('start_date')).toBeInTheDocument();
    });

    test('hands a chosen file to the flow', () => {
        render(<IssueImportPanel projects={projects} />);
        const file = new File(['title\nA'], 'a.csv');

        fireEvent.change(screen.getByLabelText('Issues file'), {
            target: { files: [file] },
        });

        expect(flow.choose).toHaveBeenCalledWith(file);
    });

    test('switches the target project', async () => {
        render(<IssueImportPanel projects={projects} />);

        await userEvent.click(screen.getByRole('radio', { name: 'Website' }));

        expect(flow.setProjectId).toHaveBeenCalledWith(2);
    });

    test('downloads the CSV template', async () => {
        render(<IssueImportPanel projects={projects} />);

        await userEvent.click(screen.getByText('Download a CSV template'));

        expect(saveBlob).toHaveBeenCalledWith(
            expect.any(Blob),
            'orbit-issues-template.csv',
        );
    });

    test('shows a placeholder while the file is being read', () => {
        Object.assign(flow, {
            phase: 'reading',
            file: new File(['x'], 'issues.csv'),
        });
        render(<IssueImportPanel projects={projects} />);

        expect(
            screen.getByRole('status', { name: 'Reading the file' }),
        ).toBeInTheDocument();
        expect(screen.getByText('issues.csv')).toBeInTheDocument();
    });

    test('reviews the preview: the rows, the details and what will be created', async () => {
        reviewing();
        render(<IssueImportPanel projects={projects} />);

        expect(
            screen.getByRole('listitem', { current: 'step' }),
        ).toHaveTextContent('Review');
        expect(screen.getByText('Issue 1')).toBeInTheDocument();
        expect(screen.getByText('(no title)')).toBeInTheDocument();
        expect(screen.getByText('…and 8 more rows.')).toBeInTheDocument();
        expect(
            screen.getByText(/Only the first 1000 rows are read/),
        ).toBeInTheDocument();
        expect(
            screen.getByText('8 issues will be created in Roadmap'),
        ).toBeInTheDocument();
        expect(screen.getByText('The title is missing.')).toBeVisible();

        await userEvent.click(screen.getByRole('button', { name: 'Import 8' }));
        expect(flow.confirm).toHaveBeenCalled();

        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(flow.reset).toHaveBeenCalled();
    });

    test('details stay folded when there are only warnings, and open on demand', async () => {
        reviewing({
            preview: {
                ...preview,
                failed: 0,
                messages: [{ row: 1, level: 'warning', message: 'Careful.' }],
            },
        });
        render(<IssueImportPanel projects={projects} />);

        const toggle = screen.getByRole('button', { name: /Details \(1\)/ });
        expect(toggle).toHaveAttribute('aria-expanded', 'false');

        await userEvent.click(toggle);
        await waitFor(() => expect(screen.getByText('Careful.')).toBeVisible());
    });

    test('removing the file starts over', async () => {
        reviewing();
        render(<IssueImportPanel projects={projects} />);

        await userEvent.click(
            screen.getByRole('button', { name: 'Remove the file' }),
        );

        expect(flow.reset).toHaveBeenCalled();
    });

    test('cannot import when no row is ready', () => {
        reviewing({ preview: { ...preview, ready: 0, messages: [] } });
        render(<IssueImportPanel projects={projects} />);

        expect(screen.getByRole('button', { name: 'Import 0' })).toBeDisabled();
    });

    test('locks everything while importing', () => {
        reviewing({ phase: 'importing' });
        render(<IssueImportPanel projects={projects} />);

        expect(
            screen.getByRole('button', { name: /Importing/ }),
        ).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
        expect(screen.getByRole('radio', { name: 'Website' })).toBeDisabled();
    });

    test('ends with the count, a link to the project and a way to start over', async () => {
        reviewing({
            phase: 'done',
            result: {
                imported: 7,
                failed: 1,
                messages: [{ row: 3, level: 'error', message: 'Broke.' }],
            },
        });
        render(<IssueImportPanel projects={projects} />);

        expect(
            screen.getByRole('listitem', { current: 'step' }),
        ).toHaveTextContent('Done');
        expect(screen.getByRole('status')).toHaveTextContent('7');
        expect(screen.getByRole('status')).toHaveTextContent(
            'issues imported into Roadmap',
        );
        expect(
            screen.getByText('1 could not be imported.'),
        ).toBeInTheDocument();
        expect(screen.getByText('Broke.')).toBeVisible();
        expect(
            screen.getByRole('link', { name: /Open project/ }),
        ).toHaveAttribute('href', '/projects/1');

        await userEvent.click(
            screen.getByRole('button', { name: 'Import another file' }),
        );
        expect(flow.reset).toHaveBeenCalled();
    });
});
