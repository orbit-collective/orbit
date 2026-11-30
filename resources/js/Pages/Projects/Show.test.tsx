import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { SavedFilter } from '@/hooks/useSavedFilters';
import { makePaginated } from '@/tests/paginated';
import { todoStatus } from '@/tests/statuses';
import { Issue, IssuePageLooks } from '@/types/Issues';
import { Project } from '@/types/Projects';
import { AssignableUser } from '@/types/Users';
import Show from './Show';

const liveMocks = vi.hoisted(() => ({ useProjectLive: vi.fn() }));

vi.mock(
    '@/Components/Molecules/ActivityExportButton/ActivityExportButton',
    () => ({
        default: ({ projectId }: { projectId?: number }) => (
            <button
                data-testid="activity-export"
                data-project={projectId ?? ''}
            />
        ),
    }),
);

vi.mock('@/live/useProjectLive', () => ({
    useProjectLive: liveMocks.useProjectLive,
}));

vi.mock('@/Layouts/MainLayout', () => ({
    default: ({
        children,
        selectedLook,
        setSelectedLook,
        project,
        projects,
        users,
        developmentEnabled,
    }: {
        children: React.ReactNode;
        selectedLook: IssuePageLooks;
        setSelectedLook: (look: IssuePageLooks) => void;
        project: Project;
        projects: Project[];
        users: AssignableUser[];
        developmentEnabled?: boolean;
    }) => (
        <div
            data-testid="main-layout"
            data-development-enabled={String(developmentEnabled)}
            data-selected-look={selectedLook}
            data-project-name={project.name}
            data-projects-count={projects.length}
            data-users-count={users.length}
        >
            <button onClick={() => setSelectedLook('List')}>
                Switch to List
            </button>
            <button onClick={() => setSelectedLook('Board')}>
                Switch to Board
            </button>
            <button onClick={() => setSelectedLook('Calendar')}>
                Switch to Calendar
            </button>
            <button onClick={() => setSelectedLook('Development')}>
                Switch to Development
            </button>
            {children}
        </div>
    ),
}));

vi.mock('@/Components/Organisms/FilterBar/FilterBar', () => ({
    default: ({
        queryParams,
        project,
        savedFilters,
        users,
    }: {
        queryParams?: Record<string, unknown>;
        project: Project;
        savedFilters: SavedFilter[];
        users: AssignableUser[];
    }) => (
        <div
            data-testid="filter-bar"
            data-project-name={project.name}
            data-saved-filters-count={savedFilters.length}
            data-users-count={users.length}
            data-query-params={JSON.stringify(queryParams ?? {})}
        />
    ),
}));

vi.mock('@/Components/Molecules/Pagination/Pagination', () => ({
    default: ({
        from,
        to,
        total,
        pageParam,
        perPageParam,
        defaultPerPage,
        preserveState,
    }: {
        from: number;
        to: number;
        total: number;
        pageParam?: string;
        perPageParam?: string;
        defaultPerPage?: number;
        preserveState?: boolean;
    }) => (
        <div
            data-testid="pagination"
            data-from={from}
            data-to={to}
            data-total={total}
            data-page-param={pageParam}
            data-per-page-param={perPageParam}
            data-default-per-page={defaultPerPage}
            data-preserve-state={String(preserveState)}
        />
    ),
}));

vi.mock('@/Components/Organisms/ActivityLogs/ActivityLogs', () => ({
    default: ({ logs }: { logs: { id: number }[] }) => (
        <div data-testid="activity-logs" data-logs-count={logs.length} />
    ),
}));

vi.mock('@/Components/Organisms/IssueTable/IssueTable', () => ({
    default: ({
        issues,
        pagination,
    }: {
        issues: Issue[];
        pagination?: React.ReactNode;
    }) => (
        <div data-testid="issue-table" data-issues-count={issues.length}>
            {pagination}
        </div>
    ),
}));

vi.mock('@/Components/Organisms/IssueBoard/IssueBoard', () => ({
    default: ({ issues }: { issues: Issue[] }) => (
        <div data-testid="issue-board" data-issues-count={issues.length} />
    ),
}));

const mockReload = vi.fn();
vi.mock('@inertiajs/react', () => ({
    router: { reload: (...args: unknown[]) => mockReload(...args) },
}));

vi.mock('@/Components/Organisms/DevelopmentView/DevelopmentView', () => ({
    default: ({
        development,
    }: {
        development: { repositories: unknown[] };
    }) => (
        <div
            data-testid="development-view"
            data-repositories-count={development.repositories.length}
        />
    ),
}));

vi.mock('@/Components/Organisms/CalendarView/CalendarView', () => ({
    default: ({
        issues,
        onRangeChange,
    }: {
        issues: Issue[];
        onRangeChange?: (from: string, to: string) => void;
    }) => (
        <div data-testid="calendar-view" data-issues-count={issues.length}>
            <button onClick={() => onRangeChange?.('2026-07-01', '2026-08-01')}>
                Report range
            </button>
        </div>
    ),
}));

const makeProject = (overrides: Partial<Project> = {}): Project => ({
    id: 1,
    name: 'Orbit',
    slug: 'orbit',
    description: '',
    color: 'purple',
    created_at: 0,
    updated_at: 0,
    ...overrides,
});

let issueId = 0;
const makeIssue = (overrides: Partial<Issue> = {}): Issue => ({
    id: `ISSUE-${issueId++}`,
    title: 'An issue',
    workflowStatus: todoStatus,
    priority: 'medium',
    project_id: 1,
    user_id: 1,
    ...overrides,
});

const makeUser = (overrides: Partial<AssignableUser> = {}): AssignableUser => ({
    id: 1,
    name: 'Jane Doe',
    ...overrides,
});

describe('Projects Show Page', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test('follows live changes of its project for the visible view', () => {
        liveMocks.useProjectLive.mockClear();
        render(
            <Show
                project={makeProject({ id: 7 })}
                issues={makePaginated([])}
                projects={[]}
                savedFilters={[]}
                users={[makeUser()]}
                activityLogs={makePaginated([])}
            />,
        );

        expect(liveMocks.useProjectLive).toHaveBeenCalledWith(
            7,
            'List',
            expect.objectContaining({ current: null }),
        );
    });

    test('renders FilterBar and MainLayout with the wired project/filters/users data', () => {
        const project = makeProject({ name: 'Roadmap' });
        const savedFilters: SavedFilter[] = [
            {
                id: 1,
                project_id: 1,
                name: 'My filter',
                context: 'project_1',
                query_params: {},
            },
        ];
        render(
            <Show
                project={project}
                issues={makePaginated([])}
                projects={[project]}
                savedFilters={savedFilters}
                users={[makeUser()]}
                activityLogs={makePaginated([])}
            />,
        );

        const layout = screen.getByTestId('main-layout');
        expect(layout).toHaveAttribute('data-project-name', 'Roadmap');
        expect(layout).toHaveAttribute('data-projects-count', '1');
        expect(layout).toHaveAttribute('data-users-count', '1');

        const filterBar = screen.getByTestId('filter-bar');
        expect(filterBar).toHaveAttribute('data-project-name', 'Roadmap');
        expect(filterBar).toHaveAttribute('data-saved-filters-count', '1');
        expect(filterBar).toHaveAttribute('data-users-count', '1');
    });

    test('swaps the view for the chosen one instead of stacking both', async () => {
        const user = userEvent.setup();
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([makeIssue()], {
                    from: 1,
                    to: 1,
                    total: 1,
                })}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Switch to Board' }),
        );

        expect(screen.getAllByTestId('issue-board')).toHaveLength(1);
        expect(screen.queryByTestId('issue-table')).not.toBeInTheDocument();
    });

    test('defaults to the List view and renders IssueTable with its pagination', () => {
        const issues = [makeIssue()];
        render(
            <Show
                project={makeProject()}
                issues={makePaginated(issues, { from: 1, to: 1, total: 1 })}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        expect(screen.getByTestId('main-layout')).toHaveAttribute(
            'data-selected-look',
            'List',
        );
        expect(screen.getByTestId('issue-table')).toHaveAttribute(
            'data-issues-count',
            '1',
        );
        const pagination = screen.getByTestId('pagination');
        expect(pagination).toHaveAttribute('data-from', '1');
        expect(pagination).toHaveAttribute('data-to', '1');
        expect(pagination).toHaveAttribute('data-total', '1');
        expect(screen.queryByTestId('issue-board')).not.toBeInTheDocument();
        expect(screen.queryByTestId('calendar-view')).not.toBeInTheDocument();
    });

    test('reads the initial view from localStorage when valid', () => {
        localStorage.setItem('selectedLook', 'Board');
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([])}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        expect(screen.getByTestId('main-layout')).toHaveAttribute(
            'data-selected-look',
            'Board',
        );
        expect(screen.getByTestId('issue-board')).toBeInTheDocument();
    });

    test('falls back to List when localStorage has an invalid value', () => {
        localStorage.setItem('selectedLook', 'Nonsense');
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([])}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        expect(screen.getByTestId('main-layout')).toHaveAttribute(
            'data-selected-look',
            'List',
        );
    });

    test('switches to the Board view, renders IssueBoard + Pagination, and persists the choice', async () => {
        const user = userEvent.setup();
        const issues = [makeIssue()];
        render(
            <Show
                project={makeProject()}
                issues={makePaginated(issues, { from: 1, to: 1, total: 1 })}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Switch to Board' }),
        );

        expect(screen.getByTestId('main-layout')).toHaveAttribute(
            'data-selected-look',
            'Board',
        );
        expect(screen.getByTestId('issue-board')).toBeInTheDocument();
        expect(screen.getByTestId('pagination')).toBeInTheDocument();
        expect(screen.queryByTestId('issue-table')).not.toBeInTheDocument();
    });

    test('switches to the Calendar view and hides pagination', async () => {
        const user = userEvent.setup();
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([makeIssue()])}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Switch to Calendar' }),
        );

        expect(screen.getByTestId('main-layout')).toHaveAttribute(
            'data-selected-look',
            'Calendar',
        );
        expect(screen.getByTestId('calendar-view')).toBeInTheDocument();
        expect(screen.queryByTestId('pagination')).not.toBeInTheDocument();
    });

    test('renders the upcoming deadlines panel alongside the calendar', async () => {
        const user = userEvent.setup();
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([makeIssue()])}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Switch to Calendar' }),
        );

        expect(screen.getByText('Upcoming Deadlines')).toBeInTheDocument();
    });

    test('gives the calendar its own issue set, not the current table page', async () => {
        const user = userEvent.setup();
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([makeIssue(), makeIssue()])}
                calendarIssues={[makeIssue(), makeIssue(), makeIssue()]}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Switch to Calendar' }),
        );

        expect(screen.getByTestId('calendar-view')).toHaveAttribute(
            'data-issues-count',
            '3',
        );
    });

    test('asks only for the calendar props, scoped to the visible range', async () => {
        const user = userEvent.setup();
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([])}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Switch to Calendar' }),
        );
        await user.click(screen.getByRole('button', { name: 'Report range' }));

        expect(mockReload).toHaveBeenCalledWith({
            only: ['calendarIssues', 'upcomingDeadlines'],
            data: { calendar_from: '2026-07-01', calendar_to: '2026-08-01' },
        });
    });

    test('reloads the calendar for the same range when its props are dropped by a filter visit', async () => {
        const user = userEvent.setup();
        const props = {
            project: makeProject(),
            issues: makePaginated([]),
            projects: [],
            savedFilters: [],
            users: [],
            activityLogs: makePaginated([]),
        };
        const { rerender } = render(<Show {...props} calendarIssues={[]} />);

        await user.click(
            screen.getByRole('button', { name: 'Switch to Calendar' }),
        );
        await user.click(screen.getByRole('button', { name: 'Report range' }));
        mockReload.mockClear();

        rerender(<Show {...props} />);

        expect(mockReload).toHaveBeenCalledTimes(1);
        expect(mockReload).toHaveBeenCalledWith(
            expect.objectContaining({
                data: {
                    calendar_from: '2026-07-01',
                    calendar_to: '2026-08-01',
                },
            }),
        );
    });

    test('forwards queryParams to FilterBar and IssueTable', () => {
        const queryParams = {
            sort: 'title' as const,
            direction: 'AZ' as const,
        };
        render(
            <Show
                project={makeProject()}
                issues={makePaginated([])}
                projects={[]}
                savedFilters={[]}
                users={[]}
                activityLogs={makePaginated([])}
                queryParams={queryParams}
            />,
        );

        expect(screen.getByTestId('filter-bar')).toHaveAttribute(
            'data-query-params',
            JSON.stringify(queryParams),
        );
    });

    test('renders the activity view with a pager on the activity page params', () => {
        localStorage.setItem('selectedLook', 'Activity');
        const project = makeProject();
        const entry = (id: number) => ({
            id,
            body: 'Created project: Roadmap',
            userId: 1,
            userName: 'Jane Doe',
            userAvatar: null,
            createdAt: '2026-01-01T10:00:00Z',
        });
        render(
            <Show
                project={project}
                issues={makePaginated([])}
                projects={[project]}
                savedFilters={[]}
                users={[makeUser()]}
                activityLogs={makePaginated([entry(1), entry(2)], {
                    from: 21,
                    to: 22,
                    total: 42,
                })}
            />,
        );

        expect(screen.getByTestId('activity-logs')).toHaveAttribute(
            'data-logs-count',
            '2',
        );
        const pagination = screen.getByTestId('pagination');
        expect(pagination).toHaveAttribute('data-from', '21');
        expect(pagination).toHaveAttribute('data-to', '22');
        expect(pagination).toHaveAttribute('data-total', '42');
        expect(pagination).toHaveAttribute('data-page-param', 'activityPage');
        expect(pagination).toHaveAttribute(
            'data-per-page-param',
            'activityPerPage',
        );
        expect(pagination).toHaveAttribute('data-default-per-page', '20');
        // The export button is scoped to this project's activity.
        expect(screen.getByTestId('activity-export')).toHaveAttribute(
            'data-project',
            String(project.id),
        );
        // Page links must not remount Show, or the Activity view would reset to the default look.
        expect(pagination).toHaveAttribute('data-preserve-state', 'true');
        expect(screen.queryByTestId('filter-bar')).not.toBeInTheDocument();
    });

    describe('Development view', () => {
        const overview = {
            connected: true,
            repositories: [{ id: 1, owner: 'orbit-collective', name: 'orbit' }],
            abilities: { manage: true, createBranch: true },
            githubLinked: true,
            canConfigure: true,
        };
        const renderShow = (development?: typeof overview | null) =>
            render(
                <Show
                    project={makeProject()}
                    issues={makePaginated([])}
                    projects={[]}
                    savedFilters={[]}
                    users={[]}
                    activityLogs={makePaginated([])}
                    development={development}
                />,
            );

        test('shows the Development view, without the filter bar, once it is chosen', async () => {
            const user = userEvent.setup();
            renderShow(overview);

            expect(screen.getByTestId('main-layout')).toHaveAttribute(
                'data-development-enabled',
                'true',
            );
            await user.click(
                screen.getByRole('button', { name: 'Switch to Development' }),
            );

            expect(screen.getByTestId('development-view')).toHaveAttribute(
                'data-repositories-count',
                '1',
            );
            expect(screen.queryByTestId('filter-bar')).not.toBeInTheDocument();
            expect(screen.queryByTestId('issue-table')).not.toBeInTheDocument();
        });

        test('opens on the remembered Development view', () => {
            localStorage.setItem('selectedLook', 'Development');
            renderShow(overview);

            expect(screen.getByTestId('development-view')).toBeInTheDocument();
            expect(liveMocks.useProjectLive).toHaveBeenLastCalledWith(
                1,
                'Development',
                expect.anything(),
            );
        });

        test('a remembered Development view falls back to the list for someone who may not open it', () => {
            localStorage.setItem('selectedLook', 'Development');
            renderShow(null);

            expect(screen.getByTestId('issue-table')).toBeInTheDocument();
            expect(
                screen.queryByTestId('development-view'),
            ).not.toBeInTheDocument();
            expect(screen.getByTestId('main-layout')).toHaveAttribute(
                'data-development-enabled',
                'false',
            );
            expect(screen.getByTestId('main-layout')).toHaveAttribute(
                'data-selected-look',
                'List',
            );
        });

        test('the view is off when the page sends no development prop', () => {
            renderShow(undefined);

            expect(screen.getByTestId('main-layout')).toHaveAttribute(
                'data-development-enabled',
                'false',
            );
        });
    });
});
