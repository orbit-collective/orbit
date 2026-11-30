import { AnimatePresence, motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import Icon from '@/Components/Atoms/Icon/Icon';
import { DownloadStatus } from '@/hooks/useExportDownload';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/focusRing';
import { DURATION, EASE } from '@/utils/motion';

interface DownloadButtonProps {
    status: DownloadStatus;
    onClick: () => void;
    /** Names the button for assistive technology (and is the visible text when `labelled`). */
    label: string;
    /** A pill with text instead of a round icon button. */
    labelled?: boolean;
    className?: string;
}

/** The check draws itself, stroke by stroke. */
function Check() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="size-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <motion.path
                d="M5 12.5l4.5 4.5L19 7.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
            />
        </svg>
    );
}

/** A ring that turns while the file is prepared. */
function Spinner() {
    return (
        <motion.svg
            viewBox="0 0 24 24"
            className="size-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        >
            <circle cx="12" cy="12" r="8.5" opacity={0.2} />
            <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" />
        </motion.svg>
    );
}

/**
 * The one download control of the Import & Export tab: the arrow drops on
 * hover, a ring turns while the file is prepared, and a check draws itself
 * once it has been saved.
 */
export default function DownloadButton({
    status,
    onClick,
    label,
    labelled = false,
    className,
}: DownloadButtonProps) {
    const { t } = useLaravelReactI18n();
    const busy = status === 'loading';
    const text = {
        idle: label,
        loading: t('download_button.preparing'),
        done: t('download_button.downloaded'),
    }[status];

    return (
        <motion.button
            type="button"
            onClick={onClick}
            disabled={busy}
            aria-label={labelled ? undefined : label}
            aria-live="polite"
            whileTap={{ scale: 0.94 }}
            className={cn(
                'group/dl relative flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden border text-sm font-medium transition-colors duration-200 disabled:cursor-progress',
                FOCUS_RING,
                labelled ? 'h-9 rounded-full px-4' : 'size-9 rounded-full',
                status === 'done'
                    ? 'border-(--success-color) bg-(--success-color)/15 text-(--success-color)'
                    : 'border-(--border-color-strong) bg-(--bg-color) text-(--text-color) hover:border-(--accent-color) hover:bg-(--accent-color) hover:text-white',
                className,
            )}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={status}
                    initial={{ opacity: 0, y: -10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    transition={{ duration: DURATION.fast, ease: EASE }}
                    className="flex items-center gap-2"
                >
                    {status === 'idle' && (
                        <Icon
                            name="Download"
                            size={16}
                            className="transition-transform duration-200 group-hover/dl:translate-y-0.5"
                        />
                    )}
                    {status === 'loading' && <Spinner />}
                    {status === 'done' && <Check />}
                    {labelled && <span>{text}</span>}
                </motion.span>
            </AnimatePresence>
        </motion.button>
    );
}
