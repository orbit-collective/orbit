import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import AnimatedNumber from '@/Components/Atoms/AnimatedNumber/AnimatedNumber';
import { EASE, riseIn, staggerParent } from '@/utils/motion';

interface ImportSuccessProps {
    imported: number;
    /** "issues imported into Roadmap" - the text after the number. */
    caption: string;
    /** Why some rows were skipped, when any were. */
    note?: string;
    /** Details and actions under the summary. */
    children?: ReactNode;
}

/** Dots that leave the ring in every direction once, like a small orbit being born. */
const BURST = Array.from({ length: 10 }, (_, index) => {
    const angle = (index / 10) * Math.PI * 2;

    return {
        x: Math.cos(angle) * 62,
        y: Math.sin(angle) * 62,
        size: index % 2 ? 4 : 6,
    };
});

/**
 * The end of an import: a ring draws itself around a check, a burst of dots
 * flies out of it, and the number of imported issues counts up.
 */
export default function ImportSuccess({
    imported,
    caption,
    note,
    children,
}: ImportSuccessProps) {
    return (
        <motion.div
            variants={staggerParent}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center gap-5 py-6 text-center"
        >
            <div className="relative flex size-24 items-center justify-center">
                {BURST.map((dot, index) => (
                    <motion.span
                        key={index}
                        aria-hidden="true"
                        className="absolute rounded-full bg-(--accent-light-color)"
                        style={{ width: dot.size, height: dot.size }}
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                        animate={{
                            x: dot.x,
                            y: dot.y,
                            opacity: [0, 1, 0],
                            scale: 1,
                        }}
                        transition={{ duration: 1, delay: 0.35, ease: EASE }}
                    />
                ))}
                <svg
                    viewBox="0 0 96 96"
                    className="size-24 -rotate-90"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle
                        cx="48"
                        cy="48"
                        r="42"
                        stroke="var(--bg-light-color)"
                        strokeWidth="4"
                    />
                    <motion.circle
                        cx="48"
                        cy="48"
                        r="42"
                        stroke="var(--success-color)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: EASE }}
                    />
                </svg>
                <svg
                    viewBox="0 0 24 24"
                    className="absolute size-9 text-(--success-color)"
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
                        transition={{ duration: 0.45, delay: 0.55, ease: EASE }}
                    />
                </svg>
            </div>

            <motion.div variants={riseIn} role="status" className="space-y-1">
                <p className="text-4xl leading-none font-semibold text-(--text-color) tabular-nums">
                    <AnimatedNumber value={imported} />
                </p>
                <p className="text-sm text-(--text-gray-color)">{caption}</p>
                {note && (
                    <p className="pt-1 text-xs text-(--error-color)">{note}</p>
                )}
            </motion.div>

            {children && (
                <motion.div variants={riseIn} className="w-full space-y-4">
                    {children}
                </motion.div>
            )}
        </motion.div>
    );
}
