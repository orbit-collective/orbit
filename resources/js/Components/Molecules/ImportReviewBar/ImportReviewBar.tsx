import { motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import AnimatedNumber from '@/Components/Atoms/AnimatedNumber/AnimatedNumber';
import { DURATION, EASE } from '@/utils/motion';

interface ImportReviewBarProps {
    /** Rows that import cleanly. */
    ready: number;
    /** Rows that import, but with something left out. */
    warnings: number;
    /** Rows that cannot be imported. */
    failed: number;
}

/**
 * The whole file as one bar: how much of it imports cleanly, with a warning
 * or not at all. The segments grow in one after another, and the counts
 * underneath tick up.
 */
export default function ImportReviewBar({
    ready,
    warnings,
    failed,
}: ImportReviewBarProps) {
    const { t } = useLaravelReactI18n();
    const total = Math.max(ready + failed, 1);
    const clean = Math.max(ready - warnings, 0);
    const segments = [
        { key: 'clean', value: clean, color: 'var(--success-color)' },
        { key: 'warnings', value: warnings, color: 'var(--warning-color)' },
        { key: 'failed', value: failed, color: 'var(--error-color)' },
    ];

    return (
        <div className="space-y-3">
            <div
                role="img"
                aria-label={t('import_review_bar.aria', {
                    ready,
                    warnings,
                    failed,
                })}
                className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-(--bg-light-color)"
            >
                {segments.map((segment, index) => (
                    <motion.span
                        key={segment.key}
                        className="h-full rounded-full"
                        style={{ backgroundColor: segment.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(segment.value / total) * 100}%` }}
                        transition={{
                            duration: DURATION.slow,
                            ease: EASE,
                            delay: index * 0.12,
                        }}
                    />
                ))}
            </div>
            <dl className="flex flex-wrap gap-x-6 gap-y-2">
                {[
                    { ...segments[0], label: t('import_review_bar.clean') },
                    { ...segments[1], label: t('import_review_bar.warnings') },
                    { ...segments[2], label: t('import_review_bar.failed') },
                ].map((item) => (
                    <div key={item.key} className="flex items-baseline gap-2">
                        <span
                            aria-hidden="true"
                            className="size-2 translate-y-px rounded-full"
                            style={{ backgroundColor: item.color }}
                        />
                        <dd className="text-lg leading-none font-semibold text-(--text-color) tabular-nums">
                            <AnimatedNumber value={item.value} />
                        </dd>
                        <dt className="text-xs text-(--text-gray-color)">
                            {item.label}
                        </dt>
                    </div>
                ))}
            </dl>
        </div>
    );
}
