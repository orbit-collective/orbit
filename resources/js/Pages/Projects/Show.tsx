import { router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useCallback, useEffect, useRef, useState } from 'react';
import ActivityExportButton from '@/Components/Molecules/ActivityExportButton/ActivityExportButton';
import Pagination from '@/Components/Molecules/Pagination/Pagination';
import ActivityLogs from '@/Components/Organisms/ActivityLogs/ActivityLogs';
import CalendarView from '@/Components/Organisms/CalendarView/CalendarView';
import DevelopmentView from '@/Components/Organisms/DevelopmentView/DevelopmentView';
import FilterBar from '@/Components/Organisms/FilterBar/FilterBar';
import IssueBoard from '@/Components/Organisms/IssueBoard/IssueBoard';
import IssueTable from '@/Components/Organisms/IssueTable/IssueTable';
import UpcomingDeadlinesPanel from '@/Components/Organisms/UpcomingDeadlinesPanel/UpcomingDeadlinesPanel';
import { ProjectLabelsProvider } from '@/context/ProjectLabelsContext';
import { ProjectPrioritiesProvider } from '@/context/ProjectPrioritiesContext';
import { SavedFilter } from '@/hooks/useSavedFilters';
import MainLayout from '@/Layouts/MainLayout';
import { useProjectLive } from '@/live/useProjectLive';
import { ActivityLogEntry } from '@/types/ActivityLog';
import { DevelopmentOverview } from '@/types/Development';
import {
    Issue,
    IssueAbilities,
    IssuePageLooks,
    PaginatedResponse,
    Sorting,
    SortingColumn,
} from '@/types/Issues';
import { IssueType } from '@/types/IssueTypes';
import { ProjectLabel } from '@/types/Labels';
import { ProjectPriority } from '@/types/Priorities';
import { Project } from '@/types/Projects';
import { RoleNameSummary } from '@/types/Roles';
import { AssignableUser } from '@/types/Users';
import {
    ACTIVITY_PAGE_PARAM,
    ACTIVITY_PER_PAGE_PARAM,
} from '@/utils/activityLog';
import { cn } from '@/utils/cn';
import { DURATION, EASE } from '@/utils/motion';

const ACTIVITY_DEFAULT_PER_PAGE = 20;

// Module-level so an omitted prop keeps one identity across renders.
const NO_PRIORITIES: ProjectPriority[] = [];

interface QueryParams {
    sort?: SortingColumn;
    direction?: Sorting;
    page?: string;
    [key: string]: any;
}

export default function Show({
    project,
    issues,
    calendarIssues,
    upcomingDeadlines,
    projects,
    queryParams = {},
    savedFilters,
    users,
    activityLogs,
    labels = [],
    priorities = NO_PRIORITIES,
    roles = [],
    issueTypes = [],
    nextIssueId = null,
    issueAbilities,
    projectRole = null,
    development = null,
}: {
    project: Project;
    issues: PaginatedResponse<Issue>;
    /** Optional props: only sent by a calendar reload, never on a normal visit. */
    calendarIssues?: Issue[];
    upcomingDeadlines?: Issue[];
    projects: Project[];
    queryParams?: QueryParams;
    savedFilters: SavedFilter[];
    users: AssignableUser[];
    activityLogs: PaginatedResponse<ActivityLogEntry>;
    labels?: ProjectLabel[];
    priorities?: ProjectPriority[];
    roles?: RoleNameSummary[];
    issueTypes?: IssueType[];
    nextIssueId?: number | null;
    issueAbilities?: IssueAbilities;
    projectRole?: string | null;
    /** What the Development view starts from; null when the user may not open it. */
    development?: DevelopmentOverview | null;
}) {
    const { t } = useLaravelReactI18n();
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);
    const [selectedLook, setSelectedLook] = useState<IssuePageLooks>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('selectedLook');
            if (
                saved === 'List' ||
                saved === 'Board' ||
                saved === 'Calendar' ||
                saved === 'Activity' ||
                saved === 'Development'
            ) {
                return saved;
            }
        }
        return 'List';
    });

    // A remembered Development view means nothing to someone who may not open it.
    const look: IssuePageLooks =
        selectedLook === 'Development' && !development ? 'List' : selectedLook;
    const ownDataLook = look === 'Activity' || look === 'Development';

    const calendarRange = useRef<[string, string] | null>(null);

    // Other people's changes re-read only what the visible view shows.
    useProjectLive(project.id, look, calendarRange);

    const loadCalendar = useCallback((from: string, to: string) => {
        calendarRange.current = [from, to];
        router.reload({
            only: ['calendarIssues', 'upcomingDeadlines'],
            data: { calendar_from: from, calendar_to: to },
        });
    }, []);

    // A filter or search change is a normal visit, which does not carry the
    // calendar props: fetch them again for the range still on screen.
    const calendarLoaded = calendarIssues !== undefined;
    const calendarWasLoaded = useRef(false);
    useEffect(() => {
        if (
            calendarWasLoaded.current &&
            !calendarLoaded &&
            look === 'Calendar' &&
            calendarRange.current
        ) {
            loadCalendar(...calendarRange.current);
        }
        calendarWasLoaded.current = calendarLoaded;
    }, [calendarLoaded, look, loadCalendar]);

    return (
        <ProjectLabelsProvider labels={labels}>
            <ProjectPrioritiesProvider priorities={priorities}>
                <MainLayout
                    selectedLook={look}
                    setSelectedLook={setSelectedLook}
                    developmentEnabled={development !== null}
                    projects={projects}
                    project={project}
                    users={users}
                >
                    <div className={'flex h-full flex-col'}>
                        {!ownDataLook && (
                            <FilterBar
                                queryParams={queryParams}
                                project={project}
                                savedFilters={savedFilters}
                                users={users}
                                issueTypes={issueTypes}
                                onPanelOpenChange={setFilterPanelOpen}
                            />
                        )}
                        <div
                            className={
                                'relative flex flex-1 overflow-hidden border-t border-(--bg-light-color)'
                            }
                        >
                            <div
                                aria-hidden="true"
                                className={cn(
                                    'pointer-events-none absolute inset-0 z-30 bg-black/10 backdrop-blur-[2px] transition-opacity duration-200 ease-out',
                                    filterPanelOpen && !ownDataLook
                                        ? 'opacity-100'
                                        : 'opacity-0',
                                )}
                            />
                            <div
                                className={
                                    'flex flex-1 flex-col overflow-hidden px-4'
                                }
                            >
                                <motion.div
                                    // Switching view fades the new one in.
                                    key={look}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: DURATION.base,
                                        ease: EASE,
                                    }}
                                    className="flex min-h-0 flex-1 flex-col overflow-hidden"
                                >
                                    {look === 'List' ? (
                                        <IssueTable
                                            issues={issues.data}
                                            queryParams={queryParams}
                                            project={project}
                                            issueTypes={issueTypes}
                                            users={users}
                                            issueAbilities={issueAbilities}
                                            projectRole={projectRole}
                                            nextIssueId={nextIssueId}
                                            pagination={
                                                <Pagination
                                                    links={issues.links}
                                                    from={issues.from}
                                                    to={issues.to}
                                                    total={issues.total}
                                                    queryParams={queryParams}
                                                />
                                            }
                                        />
                                    ) : look === 'Board' ? (
                                        <>
                                            <div
                                                className={
                                                    'flex flex-1 flex-row overflow-hidden'
                                                }
                                            >
                                                <IssueBoard
                                                    issues={issues.data}
                                                />
                                            </div>
                                            <Pagination
                                                links={issues.links}
                                                from={issues.from}
                                                to={issues.to}
                                                total={issues.total}
                                                queryParams={queryParams}
                                            />
                                        </>
                                    ) : look === 'Calendar' ? (
                                        <div className="flex flex-1 flex-col gap-4 overflow-y-auto xl:flex-row xl:overflow-hidden">
                                            <CalendarView
                                                issues={calendarIssues ?? []}
                                                onRangeChange={loadCalendar}
                                            />
                                            <UpcomingDeadlinesPanel
                                                issues={upcomingDeadlines ?? []}
                                            />
                                        </div>
                                    ) : look === 'Development' &&
                                      development ? (
                                        <DevelopmentView
                                            project={project}
                                            development={development}
                                        />
                                    ) : (
                                        <div className="mt-2 flex min-h-[400px] flex-col overflow-hidden rounded-xl border border-solid border-(--border-color) bg-(--surface-color) p-4 lg:col-span-2">
                                            <div className="mb-2 flex items-center justify-between gap-2">
                                                <h3 className="text-xs font-semibold tracking-wider text-(--text-gray-color) uppercase">
                                                    {t(
                                                        'activity_feed_panel.title',
                                                    )}
                                                </h3>
                                                <ActivityExportButton
                                                    projectId={project.id}
                                                />
                                            </div>
                                            <div
                                                key={activityLogs.current_page}
                                                className="flex-1 overflow-y-auto"
                                            >
                                                <ActivityLogs
                                                    logs={activityLogs.data}
                                                    users={users}
                                                    roles={roles}
                                                    issueTypes={issueTypes}
                                                />
                                            </div>
                                            <Pagination
                                                links={activityLogs.links}
                                                from={activityLogs.from}
                                                to={activityLogs.to}
                                                total={activityLogs.total}
                                                queryParams={queryParams}
                                                pageParam={ACTIVITY_PAGE_PARAM}
                                                perPageParam={
                                                    ACTIVITY_PER_PAGE_PARAM
                                                }
                                                defaultPerPage={
                                                    ACTIVITY_DEFAULT_PER_PAGE
                                                }
                                                preserveState
                                                className="border-t border-(--border-color) px-0 pb-0"
                                            />
                                        </div>
                                    )}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </MainLayout>
            </ProjectPrioritiesProvider>
        </ProjectLabelsProvider>
    );
}
