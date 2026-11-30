import { motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import type { icons } from 'lucide-react';
import { ReactNode, useId, useState } from 'react';
import AnimatedNumber from '@/Components/Atoms/AnimatedNumber/AnimatedNumber';
import Icon from '@/Components/Atoms/Icon/Icon';
import SegmentedControl from '@/Components/Atoms/SegmentedControl/SegmentedControl';
import Collapse from '@/Components/Molecules/Collapse/Collapse';
import DownloadButton from '@/Components/Molecules/DownloadButton/DownloadButton';
import { DownloadStatus } from '@/hooks/useExportDownload';
import { ExportFormat } from '@/types/DataTransfer';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/focusRing';
import { DURATION, EASE, rowIn } from '@/utils/motion';

interface DataExportRowProps {
    icon: keyof typeof icons;
    title: string;
    description: string;
    /** What the download will hold right now ("My activity · last 30 days"); shown under the title when it has options. */
    summary?: string;
    /** How many records the dataset holds; omitted when it is not a list. */
    count?: number;
    /** The biggest count of the list, so the bars share one scale. */
    maxCount?: number;
    formats?: ExportFormat[];
    status: DownloadStatus;
    onDownload: (format: ExportFormat) => void;
    /** Scope and range controls; they make the row foldable. */
    children?: ReactNode;
}

/**
 * One line of the export list: a glyph, what the dataset is, a bar showing how
 * much of it there is next to the others, the file format and a download
 * button. A row with options folds open under itself to scope the download.
 */
export default function DataExportRow({
    icon,
    title,
    description,
    summary,
    count,
    maxCount = 1,
    formats = ['csv', 'json'],
    status,
    onDownload,
    children,
}: DataExportRowProps) {
    const { t } = useLaravelReactI18n();
    const bodyId = useId();
    const [open, setOpen] = useState(false);
    const [format, setFormat] = useState<ExportFormat>(formats[0]);
    const foldable = children !== undefined && children !== null;

    const heading = (
        <>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-color) text-(--text-gray-color) transition-all duration-300 group-hover/row:border-(--accent-color-opacity) group-hover/row:text-(--accent-color)">
                <Icon name={icon} size={18} />
            </span>
            <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-sm font-medium text-(--text-color)">
                    {title}
                    {foldable && (
                        <motion.span
                            animate={{ rotate: open ? 180 : 0 }}
                            transition={{ duration: DURATION.fast, ease: EASE }}
                            className="text-(--text-muted-color)"
                        >
                            <Icon name="ChevronDown" size={14} />
                        </motion.span>
                    )}
                </span>
                <span className="block truncate text-xs text-(--text-gray-color)">
                    {foldable && summary ? summary : description}
                </span>
            </span>
        </>
    );

    return (
        <motion.div variants={rowIn} className="group/row">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5 transition-colors duration-200 group-hover/row:bg-(--bg-light-color)/50 sm:px-5">
                {foldable ? (
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={bodyId}
                        onClick={() => setOpen((value) => !value)}
                        className={cn(
                            'flex min-w-0 flex-1 basis-56 cursor-pointer items-center gap-3 rounded-lg text-left',
                            FOCUS_RING,
                        )}
                    >
                        {heading}
                    </button>
                ) : (
                    <div className="flex min-w-0 flex-1 basis-56 items-center gap-3">
                        {heading}
                    </div>
                )}

                <div className="hidden w-28 shrink-0 md:block">
                    {count !== undefined && (
                        <>
                            <p
                                className="text-right text-sm font-semibold text-(--text-color) tabular-nums"
                                title={t('data_export_row.records')}
                            >
                                <AnimatedNumber value={count} />
                            </p>
                            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-(--bg-light-color)">
                                <motion.div
                                    className="h-full origin-left rounded-full bg-(--accent-color)"
                                    initial={{ scaleX: 0 }}
                                    animate={{
                                        scaleX: Math.max(
                                            count / Math.max(maxCount, 1),
                                            count > 0 ? 0.04 : 0,
                                        ),
                                    }}
                                    transition={{
                                        duration: DURATION.slow,
                                        ease: EASE,
                                    }}
                                />
                            </div>
                        </>
                    )}
                </div>

                <div className="ml-auto flex shrink-0 items-center gap-3">
                    {formats.length > 1 ? (
                        <SegmentedControl
                            label={t('data_export_row.format')}
                            value={format}
                            onChange={setFormat}
                            options={formats.map((value) => ({
                                value,
                                label: value.toUpperCase(),
                            }))}
                        />
                    ) : (
                        <span className="rounded-md bg-(--bg-light-color) px-2 py-1 text-xs font-medium text-(--text-gray-color)">
                            {formats[0].toUpperCase()}
                        </span>
                    )}
                    <DownloadButton
                        status={status}
                        label={t('data_export_row.download', { name: title })}
                        onClick={() => onDownload(format)}
                    />
                </div>
            </div>

            {foldable && (
                <Collapse id={bodyId} open={open}>
                    <div className="space-y-4 px-4 pt-1 pb-5 sm:px-5 sm:pl-19">
                        {children}
                    </div>
                </Collapse>
            )}
        </motion.div>
    );
}
