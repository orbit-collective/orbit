import { AnimatePresence, motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BADGE_TOOLTIP_LOOK } from '@/Components/Atoms/Badge/Badge';
import Icon from '@/Components/Atoms/Icon/Icon';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/focusRing';
import { DURATION, EASE, SPRING } from '@/utils/motion';

/** The columns an import reads, with two sample rows. Only the title is required. */
const COLUMNS = [
    {
        key: 'title',
        required: true,
        samples: ['Fix the login bug', 'Update pricing page'],
    },
    { key: 'description', samples: ['Cannot sign in', 'Add the new plans'] },
    { key: 'type', samples: ['Bug', 'Task'] },
    { key: 'status', samples: ['todo', 'in_progress'] },
    { key: 'priority', samples: ['High', 'Medium'] },
    { key: 'labels', samples: ['bug; auth', 'design'] },
    { key: 'assignee', samples: ['ada@acme.com', ''] },
    { key: 'start_date', samples: ['2026-01-05', '2026-01-12'] },
    { key: 'end_date', samples: ['2026-01-12', ''] },
] as const;

/** How far the edges of the sheet fade out where there is more to scroll to. */
const FADE = 56;

interface Scroll {
    left: boolean;
    right: boolean;
    /** Thumb of the position track, as fractions of its width. */
    size: number;
    offset: number;
}

const FITS: Scroll = { left: false, right: false, size: 1, offset: 0 };

/**
 * Shows what a file should look like instead of listing column names: a small
 * sample sheet whose columns you can hover (header or cells) to light up and
 * read about underneath. It scrolls column by column, with arrows, a fade at
 * the edge that still has more and a position track, and a legend says which
 * columns are required.
 */
export default function ImportColumnGuide() {
    const { t } = useLaravelReactI18n();
    const scroller = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<string>('title');
    const [scroll, setScroll] = useState<Scroll>(FITS);
    const current =
        COLUMNS.find((column) => column.key === active) ?? COLUMNS[0];

    const measure = useCallback(() => {
        const node = scroller.current;

        if (!node || node.scrollWidth <= node.clientWidth + 1) {
            return setScroll(FITS);
        }

        setScroll({
            left: node.scrollLeft > 2,
            right: node.scrollLeft + node.clientWidth < node.scrollWidth - 2,
            size: node.clientWidth / node.scrollWidth,
            offset: node.scrollLeft / node.scrollWidth,
        });
    }, []);

    useEffect(() => {
        const node = scroller.current;

        if (!node) return;

        measure();
        node.addEventListener('scroll', measure, { passive: true });

        if (typeof ResizeObserver === 'undefined') {
            return () => node.removeEventListener('scroll', measure);
        }

        const observer = new ResizeObserver(measure);

        observer.observe(node);

        return () => {
            node.removeEventListener('scroll', measure);
            observer.disconnect();
        };
    }, [measure]);

    const page = (direction: 1 | -1) =>
        scroller.current?.scrollBy({
            left: direction * scroller.current.clientWidth * 0.75,
            behavior: 'smooth',
        });

    const fade = (on: boolean) => (on ? FADE : 0);
    const mask = `linear-gradient(to right, transparent 0, #000 ${fade(scroll.left)}px, #000 calc(100% - ${fade(scroll.right)}px), transparent 100%)`;

    return (
        <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h4 className="text-[11px] font-medium tracking-wider text-(--text-gray-color) uppercase">
                    {t('import_column_guide.title')}
                </h4>
                <p className="flex items-center gap-3 text-[11px] text-(--text-muted-color)">
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-(--accent-color)" />
                        {t('import_column_guide.required')}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full border border-(--text-muted-color)" />
                        {t('import_column_guide.optional')}
                    </span>
                </p>
            </div>

            <div className="relative rounded-xl border border-(--border-color) bg-(--bg-dark-color)/40">
                <div
                    ref={scroller}
                    className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain rounded-xl [&::-webkit-scrollbar]:hidden"
                    style={{ maskImage: mask, WebkitMaskImage: mask }}
                >
                    {COLUMNS.map((column, index) => {
                        const on = active === column.key;
                        // The last columns open their tooltip toward the left, so it never runs off the sheet.
                        const flip = index >= COLUMNS.length - 3;

                        return (
                            <div
                                key={column.key}
                                role="group"
                                aria-label={column.key}
                                onMouseEnter={() => setActive(column.key)}
                                className={cn(
                                    'relative w-44 shrink-0 snap-start border-r border-(--border-color) transition-colors duration-200 last:border-r-0',
                                    on && 'bg-(--accent-color-opacity)',
                                )}
                            >
                                {on && (
                                    <motion.span
                                        layoutId="import-column-marker"
                                        transition={SPRING}
                                        className="absolute inset-x-0 top-0 h-0.5 bg-(--accent-color)"
                                    />
                                )}
                                <div className="group/tip relative">
                                    <button
                                        type="button"
                                        aria-pressed={on}
                                        onFocus={() => setActive(column.key)}
                                        onClick={() => setActive(column.key)}
                                        className={cn(
                                            'flex w-full cursor-pointer items-center gap-2 px-4 pt-4 pb-3 text-left font-mono text-xs transition-colors',
                                            FOCUS_RING,
                                            on
                                                ? 'text-(--text-color)'
                                                : 'text-(--text-gray-color)',
                                        )}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={cn(
                                                'size-2 shrink-0 rounded-full',
                                                'required' in column
                                                    ? 'bg-(--accent-color)'
                                                    : 'border border-(--text-muted-color)',
                                            )}
                                        />
                                        {column.key}
                                    </button>
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            BADGE_TOOLTIP_LOOK,
                                            'pointer-events-none absolute top-[calc(100%-6px)] z-30 w-56 translate-y-1 leading-relaxed font-sans whitespace-normal opacity-0 transition-all duration-200 ease-in-out group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100 group-hover/tip:translate-y-0 group-hover/tip:opacity-100',
                                            flip ? 'right-3' : 'left-3',
                                        )}
                                    >
                                        {t(
                                            `import_column_guide.col_${column.key}`,
                                        )}
                                    </span>
                                </div>
                                {column.samples.map((sample, row) => (
                                    <p
                                        key={row}
                                        className={cn(
                                            'truncate border-t border-(--border-color) px-4 py-3 text-xs transition-colors duration-200',
                                            on
                                                ? 'text-(--text-color)'
                                                : 'text-(--text-gray-color)',
                                        )}
                                    >
                                        {sample || (
                                            <span className="text-(--text-muted-color)">
                                                —
                                            </span>
                                        )}
                                    </p>
                                ))}
                            </div>
                        );
                    })}
                </div>

                <AnimatePresence>
                    {(['left', 'right'] as const).map(
                        (side) =>
                            scroll[side] && (
                                <motion.button
                                    key={side}
                                    type="button"
                                    aria-label={t(
                                        `import_column_guide.scroll_${side}`,
                                    )}
                                    onClick={() =>
                                        page(side === 'left' ? -1 : 1)
                                    }
                                    initial={{ opacity: 0, scale: 0.7 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.7 }}
                                    whileHover={{ scale: 1.08 }}
                                    whileTap={{ scale: 0.92 }}
                                    transition={{
                                        duration: DURATION.fast,
                                        ease: EASE,
                                    }}
                                    className={cn(
                                        'absolute top-1/2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-(--border-color-strong) bg-(--bg-color) text-(--text-color) shadow-lg transition-colors hover:border-(--accent-color) hover:bg-(--accent-color) hover:text-white',
                                        FOCUS_RING,
                                        side === 'left' ? 'left-2' : 'right-2',
                                    )}
                                >
                                    <Icon
                                        name={
                                            side === 'left'
                                                ? 'ChevronLeft'
                                                : 'ChevronRight'
                                        }
                                        size={16}
                                    />
                                </motion.button>
                            ),
                    )}
                </AnimatePresence>
            </div>

            {scroll.size < 1 && (
                <div
                    aria-hidden="true"
                    className="relative mx-auto h-1 w-28 overflow-hidden rounded-full bg-(--bg-light-color)"
                >
                    <motion.span
                        className="absolute inset-y-0 rounded-full bg-(--accent-color)"
                        animate={{
                            left: `${scroll.offset * 100}%`,
                            width: `${scroll.size * 100}%`,
                        }}
                        transition={{ duration: DURATION.fast, ease: EASE }}
                    />
                </div>
            )}

            <div
                aria-live="polite"
                className="min-h-10 text-xs leading-relaxed"
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                        key={current.key}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: DURATION.fast, ease: EASE }}
                        className="text-(--text-gray-color)"
                    >
                        <code className="rounded bg-(--bg-light-color) px-1.5 py-0.5 font-mono text-(--text-color)">
                            {current.key}
                        </code>{' '}
                        <span
                            className={cn(
                                'font-medium',
                                'required' in current
                                    ? 'text-(--accent-light-color)'
                                    : 'text-(--text-muted-color)',
                            )}
                        >
                            {'required' in current
                                ? t('import_column_guide.required')
                                : t('import_column_guide.optional')}
                        </span>
                        {' · '}
                        {t(`import_column_guide.col_${current.key}`)}
                    </motion.p>
                </AnimatePresence>
            </div>
            <p className="text-[11px] text-(--text-muted-color)">
                {t('import_column_guide.hint')}
            </p>
        </section>
    );
}
