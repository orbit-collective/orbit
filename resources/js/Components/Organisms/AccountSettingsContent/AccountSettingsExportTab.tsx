import { motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useState } from 'react';
import AnimatedNumber from '@/Components/Atoms/AnimatedNumber/AnimatedNumber';
import ArchiveStack from '@/Components/Molecules/ArchiveStack/ArchiveStack';
import ChoiceChips from '@/Components/Molecules/ChoiceChips/ChoiceChips';
import DataExportRow from '@/Components/Molecules/DataExportRow/DataExportRow';
import DateRangeChips from '@/Components/Molecules/DateRangeChips/DateRangeChips';
import DownloadButton from '@/Components/Molecules/DownloadButton/DownloadButton';
import SettingsPanel from '@/Components/Molecules/SettingsPanel/SettingsPanel';
import IssueImportPanel from '@/Components/Organisms/IssueImportPanel/IssueImportPanel';
import { useExportDownload } from '@/hooks/useExportDownload';
import {
    ExportCounts,
    ExportDataset,
    ExportFormat,
    TransferProject,
} from '@/types/DataTransfer';
import { exportUrl } from '@/utils/dataTransfer';
import { rowIn } from '@/utils/motion';

interface AccountSettingsExportTabProps {
    counts?: ExportCounts;
    /** Projects a whole dataset can be exported from. */
    exportProjects?: TransferProject[];
    /** Projects the person may import issues into. */
    importProjects?: TransferProject[];
}

const EMPTY_COUNTS: ExportCounts = {
    issues: 0,
    comments: 0,
    activity: 0,
    projects: 0,
};

const MINE = 'mine';

/** Starts one download per row, so each row shows its own progress. */
function useDataset(dataset: ExportDataset) {
    const { status, download } = useExportDownload();

    return {
        status,
        run: (
            format: ExportFormat,
            options: {
                project?: number | null;
                from?: string;
                to?: string;
            } = {},
        ) =>
            download(
                exportUrl(dataset, { format, ...options }),
                `orbit-${dataset}.${format}`,
            ),
    };
}

function SectionLabel({ children }: { children: string }) {
    return (
        <p className="mb-2 text-[11px] font-medium tracking-wider text-(--text-gray-color) uppercase">
            {children}
        </p>
    );
}

export default function AccountSettingsExportTab({
    counts = EMPTY_COUNTS,
    exportProjects = [],
    importProjects = [],
}: AccountSettingsExportTabProps) {
    const { t } = useLaravelReactI18n();
    const account = useDataset('account');
    const issues = useDataset('issues');
    const comments = useDataset('comments');
    const activity = useDataset('activity');
    const projects = useDataset('projects');
    const profile = useDataset('profile');
    const [issueScope, setIssueScope] = useState(MINE);
    const [activityScope, setActivityScope] = useState(MINE);
    const [range, setRange] = useState({ from: '', to: '' });

    const projectOf = (scope: string) =>
        scope === MINE ? null : Number(scope);
    const scopeName = (scope: string, mine: string) =>
        scope === MINE
            ? mine
            : (exportProjects.find((project) => String(project.id) === scope)
                  ?.name ?? mine);
    const scopeOptions = (mine: string) => [
        { value: MINE, label: mine, icon: 'User' as const },
        ...exportProjects.map((project) => ({
            value: String(project.id),
            label: project.name,
            color: project.color ?? 'var(--accent-color)',
        })),
    ];

    const total =
        counts.issues + counts.comments + counts.activity + counts.projects;
    const maxCount = Math.max(
        counts.issues,
        counts.comments,
        counts.activity,
        counts.projects,
        1,
    );
    const rangeLabel =
        range.from || range.to
            ? `${range.from || '…'} → ${range.to || '…'}`
            : t('account_settings.export.all_time');
    const issuesMine = t('account_settings.export.issues_mine');
    const logMine = t('account_settings.export.log_mine');

    return (
        <div className="space-y-5">
            <SettingsPanel
                id="export"
                icon="Download"
                title={t('account_settings.export.title')}
                description={t('account_settings.export.description')}
                collapsedSummary={t('account_settings.export.summary')}
            >
                <motion.div variants={rowIn} className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-xl border border-(--border-color) bg-(--bg-dark-color)/40 p-5">
                        <ArchiveStack status={account.status} />
                        <div className="min-w-0 flex-1 basis-64 space-y-1.5">
                            <p className="text-base font-semibold text-(--text-color)">
                                {t('account_settings.export.full_title')}
                            </p>
                            <p className="text-sm text-(--text-gray-color)">
                                {t('account_settings.export.full_description')}
                            </p>
                            <p className="flex items-baseline gap-1.5 text-xs text-(--text-muted-color)">
                                <span className="text-sm font-semibold text-(--text-color) tabular-nums">
                                    <AnimatedNumber value={total} />
                                </span>
                                {t('account_settings.export.total_label')}
                            </p>
                        </div>
                        <DownloadButton
                            labelled
                            status={account.status}
                            label={t('account_settings.export.full_button')}
                            onClick={() => account.run('json')}
                        />
                    </div>
                </motion.div>

                <DataExportRow
                    icon="ListChecks"
                    title={t('account_settings.export.issues_title')}
                    description={t(
                        'account_settings.export.issues_description',
                    )}
                    summary={scopeName(issueScope, issuesMine)}
                    count={counts.issues}
                    maxCount={maxCount}
                    status={issues.status}
                    onDownload={(format) =>
                        issues.run(format, { project: projectOf(issueScope) })
                    }
                >
                    <div>
                        <SectionLabel>
                            {t('account_settings.export.scope')}
                        </SectionLabel>
                        <ChoiceChips
                            label={t('account_settings.export.scope')}
                            options={scopeOptions(issuesMine)}
                            value={issueScope}
                            onChange={setIssueScope}
                        />
                    </div>
                </DataExportRow>

                <DataExportRow
                    icon="Activity"
                    title={t('account_settings.export.log_title')}
                    description={t('account_settings.export.log_description')}
                    summary={`${scopeName(activityScope, logMine)} · ${rangeLabel}`}
                    count={counts.activity}
                    maxCount={maxCount}
                    status={activity.status}
                    onDownload={(format) =>
                        activity.run(format, {
                            project: projectOf(activityScope),
                            ...range,
                        })
                    }
                >
                    <div>
                        <SectionLabel>
                            {t('account_settings.export.scope')}
                        </SectionLabel>
                        <ChoiceChips
                            label={t('account_settings.export.scope')}
                            options={scopeOptions(logMine)}
                            value={activityScope}
                            onChange={setActivityScope}
                        />
                    </div>
                    <div>
                        <SectionLabel>
                            {t('account_settings.export.period')}
                        </SectionLabel>
                        <DateRangeChips
                            from={range.from}
                            to={range.to}
                            onChange={setRange}
                        />
                    </div>
                </DataExportRow>

                <DataExportRow
                    icon="MessageSquare"
                    title={t('account_settings.export.comments_title')}
                    description={t(
                        'account_settings.export.comments_description',
                    )}
                    count={counts.comments}
                    maxCount={maxCount}
                    status={comments.status}
                    onDownload={(format) => comments.run(format)}
                />

                <DataExportRow
                    icon="FolderKanban"
                    title={t('account_settings.export.projects_title')}
                    description={t(
                        'account_settings.export.projects_description',
                    )}
                    count={counts.projects}
                    maxCount={maxCount}
                    status={projects.status}
                    onDownload={(format) => projects.run(format)}
                />

                <DataExportRow
                    icon="User"
                    title={t('account_settings.export.profile_title')}
                    description={t(
                        'account_settings.export.profile_description',
                    )}
                    status={profile.status}
                    onDownload={(format) => profile.run(format)}
                />
            </SettingsPanel>

            <SettingsPanel
                id="import"
                icon="Upload"
                title={t('account_settings.import.title')}
                description={t('account_settings.import.description')}
                collapsedSummary={t('account_settings.import.summary')}
            >
                <IssueImportPanel projects={importProjects} />
            </SettingsPanel>
        </div>
    );
}
