import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import AccountSettingsExportTab from './AccountSettingsExportTab';

const download = vi.fn();
vi.mock('@/hooks/useExportDownload', () => ({
    useExportDownload: () => ({ status: 'idle', download }),
}));
vi.mock('@/Components/Organisms/IssueImportPanel/IssueImportPanel', () => ({
    default: ({ projects }: { projects: unknown[] }) => (
        <div data-testid="import" data-projects={projects.length} />
    ),
}));

vi.mock('@/Components/Molecules/Calendar/Calendar', () => ({
    default: ({
        onSelect,
        minDate,
    }: {
        onSelect: (date: Date) => void;
        minDate?: Date;
    }) => (
        <div data-testid="calendar" data-min={minDate ? 'yes' : ''}>
            <button onClick={() => onSelect(new Date(2026, 0, 1))}>
                pick jan 1
            </button>
            <button onClick={() => onSelect(new Date(2026, 1, 1))}>
                pick feb 1
            </button>
        </div>
    ),
}));

vi.mock('@/Components/Molecules/Calendar/Calendar', () => ({
    default: ({
        onSelect,
        minDate,
    }: {
        onSelect: (date: Date) => void;
        minDate?: Date;
    }) => (
        <div data-testid="calendar" data-min={minDate ? 'yes' : ''}>
            <button onClick={() => onSelect(new Date(2026, 0, 1))}>
                pick jan 1
            </button>
            <button onClick={() => onSelect(new Date(2026, 1, 1))}>
                pick feb 1
            </button>
        </div>
    ),
}));

const projects = [{ id: 4, name: 'Roadmap', color: null }];
const counts = { issues: 12, comments: 5, activity: 40, projects: 3 };

const row = (title: string) =>
    screen.getByText(title).closest('[class*="group/row"]') as HTMLElement;

beforeEach(() => vi.clearAllMocks());

describe('AccountSettingsExportTab', () => {
    test('lists every dataset, totals them up and hands projects to the import', () => {
        render(
            <AccountSettingsExportTab
                counts={counts}
                exportProjects={projects}
                importProjects={projects}
            />,
        );

        for (const title of [
            'Issues',
            'Activity log',
            'Comments',
            'Projects',
            'Profile',
        ]) {
            expect(screen.getByText(title)).toBeInTheDocument();
        }
        expect(screen.getByText('40')).toBeInTheDocument();
        expect(screen.getByText('60')).toBeInTheDocument();
        expect(screen.getByTestId('import')).toHaveAttribute(
            'data-projects',
            '1',
        );
    });

    test('works without any props', () => {
        render(<AccountSettingsExportTab />);

        expect(screen.getByText('Export your data')).toBeInTheDocument();
    });

    test('downloads the whole account as JSON', async () => {
        render(<AccountSettingsExportTab counts={counts} />);

        await userEvent.click(
            screen.getByRole('button', { name: 'Download JSON' }),
        );

        expect(download).toHaveBeenCalledWith(
            '/export/account?format=json',
            'orbit-account.json',
        );
    });

    test('downloads a dataset in the chosen format', async () => {
        render(<AccountSettingsExportTab counts={counts} />);

        await userEvent.click(
            within(row('Comments')).getByRole('button', { name: /Download/ }),
        );

        expect(download).toHaveBeenCalledWith(
            '/export/comments?format=csv',
            'orbit-comments.csv',
        );
    });

    test('exports the activity of a picked project within a date range', async () => {
        render(
            <AccountSettingsExportTab
                counts={counts}
                exportProjects={projects}
            />,
        );
        const activity = row('Activity log');

        await userEvent.click(
            within(activity).getByRole('button', { expanded: false }),
        );
        await userEvent.click(
            within(activity).getByRole('radio', { name: 'Roadmap' }),
        );
        await userEvent.click(
            within(activity).getByRole('button', { name: 'From' }),
        );
        await userEvent.click(screen.getByText('pick jan 1'));
        await userEvent.click(
            within(activity).getByRole('button', { name: 'To' }),
        );
        await userEvent.click(screen.getByText('pick feb 1'));

        expect(
            within(activity).getByText('Roadmap · 2026-01-01 → 2026-02-01'),
        ).toBeInTheDocument();

        await userEvent.click(
            within(activity).getByRole('button', { name: /Download/ }),
        );

        expect(download).toHaveBeenCalledWith(
            '/export/activity?format=csv&project=4&from=2026-01-01&to=2026-02-01',
            'orbit-activity.csv',
        );
    });

    test('exports a whole project of issues', async () => {
        render(
            <AccountSettingsExportTab
                counts={counts}
                exportProjects={projects}
            />,
        );
        const issues = row('Issues');

        await userEvent.click(
            within(issues).getByRole('button', { expanded: false }),
        );
        await userEvent.click(
            within(issues).getByRole('radio', { name: 'Roadmap' }),
        );
        await userEvent.click(within(issues).getByText('JSON'));
        await userEvent.click(
            within(issues).getByRole('button', { name: /Download/ }),
        );

        expect(download).toHaveBeenCalledWith(
            '/export/issues?format=json&project=4',
            'orbit-issues.json',
        );
    });
});
