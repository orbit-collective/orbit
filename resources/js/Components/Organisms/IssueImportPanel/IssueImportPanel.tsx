import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useMemo, useRef, useState } from 'react';
import AutoHeight from '@/Components/Atoms/AutoHeight/AutoHeight';
import Button from '@/Components/Atoms/Button/Button';
import Icon from '@/Components/Atoms/Icon/Icon';
import ChoiceChips from '@/Components/Molecules/ChoiceChips/ChoiceChips';
import Collapse from '@/Components/Molecules/Collapse/Collapse';
import ImportColumnGuide from '@/Components/Molecules/ImportColumnGuide/ImportColumnGuide';
import ImportDropzone from '@/Components/Molecules/ImportDropzone/ImportDropzone';
import ImportReviewBar from '@/Components/Molecules/ImportReviewBar/ImportReviewBar';
import ImportStepper from '@/Components/Molecules/ImportStepper/ImportStepper';
import ImportSuccess from '@/Components/Molecules/ImportSuccess/ImportSuccess';
import { ImportPhase, useIssueImport } from '@/hooks/useIssueImport';
import { ImportMessage, TransferProject } from '@/types/DataTransfer';
import { cn } from '@/utils/cn';
import {
    ISSUE_IMPORT_TEMPLATE,
    formatFileSize,
    saveBlob,
} from '@/utils/dataTransfer';
import { DURATION, EASE } from '@/utils/motion';

interface IssueImportPanelProps {
    /** Projects the person may create issues in. */
    projects: TransferProject[];
}

const STEP_OF: Record<ImportPhase, number> = {
    empty: 0,
    reading: 1,
    review: 1,
    importing: 1,
    done: 2,
};

/** Steps slide the way the person is moving: forward in from the right, back in from the left. */
const slide = {
    enter: (direction: number) => ({ opacity: 0, x: direction * 28 }),
    center: { opacity: 1, x: 0 },
    exit: (direction: number) => ({ opacity: 0, x: direction * -28 }),
};

function Details({ messages }: { messages: ImportMessage[] }) {
    const { t } = useLaravelReactI18n();
    const errors = messages.filter((message) => message.level === 'error');
    const [open, setOpen] = useState(errors.length > 0);

    if (messages.length === 0) return null;

    return (
        <div className="overflow-hidden rounded-xl border border-(--border-color)">
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2.5 text-left text-xs font-medium text-(--text-color) transition-colors hover:bg-(--bg-light-color)"
            >
                <Icon
                    name={
                        errors.length > 0
                            ? 'CircleX'
                            : 'TriangleExclamationPoint'
                    }
                    size={14}
                    className={
                        errors.length > 0
                            ? 'text-(--error-color)'
                            : 'text-(--warning-color)'
                    }
                />
                {t('issue_import_panel.details', { count: messages.length })}
                <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    className="ml-auto text-(--text-muted-color)"
                >
                    <Icon name="ChevronDown" size={14} />
                </motion.span>
            </button>
            <Collapse open={open}>
                <ul
                    aria-label={t('issue_import_panel.messages')}
                    className="max-h-44 space-y-1.5 overflow-y-auto border-t border-(--border-color) px-3.5 py-3 text-xs"
                >
                    {messages.map((message, index) => (
                        <li
                            key={`${message.row}-${index}`}
                            className="flex items-start gap-2"
                        >
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'mt-1.5 size-1.5 shrink-0 rounded-full',
                                    message.level === 'error'
                                        ? 'bg-(--error-color)'
                                        : 'bg-(--warning-color)',
                                )}
                            />
                            <span className="text-(--text-gray-color)">
                                <span className="font-medium text-(--text-color)">
                                    {t('issue_import_panel.row', {
                                        row: message.row,
                                    })}
                                </span>{' '}
                                {message.message}
                            </span>
                        </li>
                    ))}
                </ul>
            </Collapse>
        </div>
    );
}

/**
 * Import issues from a CSV or JSON file as a three-step flow - choose, review,
 * done - that slides between its steps. Nothing is written until the person
 * confirms on the review step; the review shows how much of the file imports
 * cleanly before they do.
 */
export default function IssueImportPanel({ projects }: IssueImportPanelProps) {
    const { t } = useLaravelReactI18n();
    const flow = useIssueImport(projects[0]?.id ?? null);
    const step = STEP_OF[flow.phase];
    const previous = useRef(step);
    const direction = step >= previous.current ? 1 : -1;
    const project = projects.find((item) => item.id === flow.projectId);
    const busy = flow.phase === 'reading' || flow.phase === 'importing';
    const preview = flow.preview;
    const warningRows = useMemo(
        () =>
            new Set(
                (preview?.messages ?? [])
                    .filter((message) => message.level === 'warning')
                    .map((message) => message.row),
            ),
        [preview],
    );

    previous.current = step;

    if (projects.length === 0) {
        return (
            <p className="px-5 py-8 text-center text-sm text-(--text-gray-color)">
                {t('issue_import_panel.no_projects')}
            </p>
        );
    }

    const chips = (
        <div className="space-y-2">
            <p className="text-[11px] font-medium tracking-wider text-(--text-gray-color) uppercase">
                {t('issue_import_panel.project')}
            </p>
            <ChoiceChips
                label={t('issue_import_panel.project')}
                disabled={busy}
                value={String(flow.projectId)}
                onChange={(value) => flow.setProjectId(Number(value))}
                options={projects.map((item) => ({
                    value: String(item.id),
                    label: item.name,
                    color: item.color ?? 'var(--accent-color)',
                }))}
            />
        </div>
    );

    return (
        <div className="space-y-6 px-4 py-5 sm:px-6">
            <ImportStepper
                label={t('issue_import_panel.steps')}
                steps={[
                    t('issue_import_panel.step_choose'),
                    t('issue_import_panel.step_review'),
                    t('issue_import_panel.step_done'),
                ]}
                current={step}
            />

            <AutoHeight>
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={slide}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: DURATION.base, ease: EASE }}
                    >
                        {step === 0 && (
                            <div className="space-y-6">
                                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
                                    <ImportDropzone
                                        label={t('issue_import_panel.file')}
                                        onPick={flow.choose}
                                    />
                                    <div className="space-y-5">
                                        {chips}
                                        <div className="space-y-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    saveBlob(
                                                        new Blob(
                                                            [
                                                                `﻿${ISSUE_IMPORT_TEMPLATE}`,
                                                            ],
                                                            {
                                                                type: 'text/csv',
                                                            },
                                                        ),
                                                        'orbit-issues-template.csv',
                                                    )
                                                }
                                                className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-(--accent-light-color) hover:text-(--text-color)"
                                            >
                                                <Icon
                                                    name="Download"
                                                    size={13}
                                                    className="transition-transform group-hover:translate-y-0.5"
                                                />
                                                {t(
                                                    'issue_import_panel.template',
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <ImportColumnGuide />
                            </div>
                        )}

                        {step === 1 && flow.file && (
                            <div className="space-y-5">
                                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                                    <div className="flex min-w-0 flex-1 basis-60 items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-dark-color)/40 p-2.5 pr-3">
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-(--accent-color-opacity) text-(--accent-light-color)">
                                            <Icon
                                                name={
                                                    flow.file.name
                                                        .toLowerCase()
                                                        .endsWith('.json')
                                                        ? 'FileBraces'
                                                        : 'FileSpreadsheet'
                                                }
                                                size={18}
                                            />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-medium text-(--text-color)">
                                                {flow.file.name}
                                            </span>
                                            <span className="block text-xs text-(--text-gray-color)">
                                                {formatFileSize(flow.file.size)}
                                                {preview &&
                                                    ` · ${preview.format.toUpperCase()}`}
                                            </span>
                                        </span>
                                        <button
                                            type="button"
                                            disabled={busy}
                                            onClick={flow.reset}
                                            aria-label={t(
                                                'issue_import_panel.remove',
                                            )}
                                            className="flex size-7 cursor-pointer items-center justify-center rounded-full text-(--text-gray-color) transition-colors hover:bg-(--bg-light-color-hover) hover:text-(--text-color) disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <Icon name="X" size={14} />
                                        </button>
                                    </div>
                                    {chips}
                                </div>

                                {!preview ? (
                                    <div
                                        role="status"
                                        aria-label={t(
                                            'issue_import_panel.reading',
                                        )}
                                        className="space-y-2.5"
                                    >
                                        {[100, 82, 64].map((width, index) => (
                                            <motion.span
                                                key={width}
                                                className="block h-3 rounded-full bg-(--bg-light-color-hover)"
                                                style={{ width: `${width}%` }}
                                                animate={{
                                                    opacity: [0.4, 1, 0.4],
                                                }}
                                                transition={{
                                                    duration: 1.4,
                                                    repeat: Infinity,
                                                    delay: index * 0.15,
                                                }}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <>
                                        <ImportReviewBar
                                            ready={preview.ready}
                                            warnings={preview.warnings}
                                            failed={preview.failed}
                                        />

                                        <div className="overflow-x-auto rounded-xl border border-(--border-color)">
                                            <table className="w-full min-w-136 text-left text-xs">
                                                <thead>
                                                    <tr className="text-[11px] tracking-wider text-(--text-muted-color) uppercase">
                                                        {[
                                                            'title',
                                                            'type',
                                                            'status',
                                                            'priority',
                                                            'assignee',
                                                        ].map((column) => (
                                                            <th
                                                                key={column}
                                                                className="px-3.5 py-2.5 font-medium first:pl-9"
                                                            >
                                                                {t(
                                                                    `issue_import_panel.column_${column}`,
                                                                )}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {preview.rows.map(
                                                        (row, index) => (
                                                            <motion.tr
                                                                key={row.row}
                                                                initial={{
                                                                    opacity: 0,
                                                                    y: 6,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    y: 0,
                                                                }}
                                                                transition={{
                                                                    duration:
                                                                        DURATION.base,
                                                                    ease: EASE,
                                                                    delay:
                                                                        index *
                                                                        0.04,
                                                                }}
                                                                className="border-t border-(--border-color) text-(--text-gray-color)"
                                                            >
                                                                <td className="max-w-60 px-3.5 py-2.5">
                                                                    <span className="flex items-center gap-2.5">
                                                                        <span
                                                                            aria-hidden="true"
                                                                            className={cn(
                                                                                'size-2 shrink-0 rounded-full',
                                                                                !row.ok
                                                                                    ? 'bg-(--error-color)'
                                                                                    : warningRows.has(
                                                                                            row.row,
                                                                                        )
                                                                                      ? 'bg-(--warning-color)'
                                                                                      : 'bg-(--success-color)',
                                                                            )}
                                                                        />
                                                                        <span
                                                                            className={cn(
                                                                                'truncate font-medium',
                                                                                row.ok
                                                                                    ? 'text-(--text-color)'
                                                                                    : 'text-(--error-color)',
                                                                            )}
                                                                        >
                                                                            {row.title ||
                                                                                t(
                                                                                    'issue_import_panel.no_title',
                                                                                )}
                                                                        </span>
                                                                    </span>
                                                                </td>
                                                                <td className="px-3.5 py-2.5">
                                                                    {row.type}
                                                                </td>
                                                                <td className="px-3.5 py-2.5">
                                                                    {row.status ??
                                                                        '—'}
                                                                </td>
                                                                <td className="px-3.5 py-2.5">
                                                                    {row.priority ??
                                                                        '—'}
                                                                </td>
                                                                <td className="px-3.5 py-2.5">
                                                                    {row.assignee ??
                                                                        '—'}
                                                                </td>
                                                            </motion.tr>
                                                        ),
                                                    )}
                                                </tbody>
                                            </table>
                                            {(preview.total >
                                                preview.rows.length ||
                                                preview.truncated) && (
                                                <p className="border-t border-(--border-color) px-3.5 py-2.5 text-xs text-(--text-gray-color)">
                                                    {t(
                                                        'issue_import_panel.more_rows',
                                                        {
                                                            count:
                                                                preview.total -
                                                                preview.rows
                                                                    .length,
                                                        },
                                                    )}
                                                    {preview.truncated && (
                                                        <span className="text-(--warning-color)">
                                                            {' '}
                                                            {t(
                                                                'issue_import_panel.truncated',
                                                            )}
                                                        </span>
                                                    )}
                                                </p>
                                            )}
                                        </div>

                                        <Details messages={preview.messages} />

                                        <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-dark-color)/40 px-4 py-3">
                                            {flow.phase === 'importing' && (
                                                <motion.span
                                                    aria-hidden="true"
                                                    className="absolute inset-x-0 top-0 h-0.5 w-1/3 bg-(--accent-color)"
                                                    animate={{
                                                        x: ['-100%', '300%'],
                                                    }}
                                                    transition={{
                                                        duration: 1.2,
                                                        repeat: Infinity,
                                                        ease: 'easeInOut',
                                                    }}
                                                />
                                            )}
                                            <p className="text-sm text-(--text-gray-color)">
                                                {t(
                                                    'issue_import_panel.summary',
                                                    {
                                                        count: preview.ready,
                                                        project:
                                                            project?.name ?? '',
                                                    },
                                                )}
                                            </p>
                                            <div className="flex gap-2">
                                                <Button
                                                    type="button"
                                                    isBox
                                                    isDisabled={busy}
                                                    className="px-4 py-2"
                                                    onClick={flow.reset}
                                                >
                                                    {t(
                                                        'issue_import_panel.cancel',
                                                    )}
                                                </Button>
                                                <Button
                                                    type="button"
                                                    isDisabled={
                                                        busy ||
                                                        preview.ready === 0
                                                    }
                                                    onClick={flow.confirm}
                                                    className="px-4 py-2"
                                                >
                                                    {flow.phase ===
                                                    'importing' ? (
                                                        <>
                                                            <Icon
                                                                name="LoaderCircle"
                                                                size={14}
                                                                className="animate-spin"
                                                            />
                                                            {t(
                                                                'issue_import_panel.importing',
                                                            )}
                                                        </>
                                                    ) : (
                                                        t(
                                                            'issue_import_panel.import',
                                                            {
                                                                count: preview.ready,
                                                            },
                                                        )
                                                    )}
                                                </Button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {step === 2 && flow.result && (
                            <ImportSuccess
                                imported={flow.result.imported}
                                caption={t('issue_import_panel.done_caption', {
                                    project: project?.name ?? '',
                                })}
                                note={
                                    flow.result.failed > 0
                                        ? t('issue_import_panel.done_failed', {
                                              count: flow.result.failed,
                                          })
                                        : undefined
                                }
                            >
                                <Details messages={flow.result.messages} />
                                <div className="flex flex-wrap justify-center gap-2">
                                    {project && (
                                        <Link
                                            href={`/projects/${project.id}`}
                                            className="inline-flex items-center gap-2 rounded-full bg-(--accent-color) px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-(--accent-light-color)"
                                        >
                                            {t(
                                                'issue_import_panel.open_project',
                                            )}
                                            <Icon name="ArrowRight" size={14} />
                                        </Link>
                                    )}
                                    <Button
                                        type="button"
                                        isBox
                                        className="rounded-full px-4 py-2"
                                        onClick={flow.reset}
                                    >
                                        {t('issue_import_panel.import_another')}
                                    </Button>
                                </div>
                            </ImportSuccess>
                        )}
                    </motion.div>
                </AnimatePresence>
            </AutoHeight>
        </div>
    );
}
