import { motion } from 'framer-motion';
import Icon from '@/Components/Atoms/Icon/Icon';
import { cn } from '@/utils/cn';
import { DURATION, EASE } from '@/utils/motion';

interface ImportStepperProps {
    /** Names the list for assistive technology. */
    label: string;
    steps: string[];
    /** Index of the step the person is on. */
    current: number;
}

/**
 * Three nodes on one track. The line fills toward the step you are on, a
 * finished node draws its check, and the current one breathes.
 */
export default function ImportStepper({
    label,
    steps,
    current,
}: ImportStepperProps) {
    return (
        <ol aria-label={label} className="flex items-center">
            {steps.map((step, index) => {
                const done = index < current;
                const active = index === current;

                return (
                    <li
                        key={step}
                        aria-current={active ? 'step' : undefined}
                        className={cn(
                            'flex items-center',
                            index < steps.length - 1 && 'flex-1',
                        )}
                    >
                        <span className="flex items-center gap-2.5">
                            <span className="relative flex size-7 shrink-0 items-center justify-center">
                                {active && (
                                    <motion.span
                                        aria-hidden="true"
                                        className="absolute inset-0 rounded-full bg-(--accent-color)"
                                        animate={{
                                            scale: [1, 1.6],
                                            opacity: [0.35, 0],
                                        }}
                                        transition={{
                                            duration: 1.8,
                                            repeat: Infinity,
                                            ease: 'easeOut',
                                        }}
                                    />
                                )}
                                <motion.span
                                    initial={false}
                                    animate={{
                                        backgroundColor:
                                            done || active
                                                ? 'var(--accent-color)'
                                                : 'rgba(0,0,0,0)',
                                        scale: active ? 1 : 0.92,
                                    }}
                                    transition={{
                                        duration: DURATION.base,
                                        ease: EASE,
                                    }}
                                    className={cn(
                                        'relative flex size-7 items-center justify-center rounded-full border text-xs font-semibold',
                                        done || active
                                            ? 'border-(--accent-color) text-white'
                                            : 'border-(--border-color-strong) text-(--text-muted-color)',
                                    )}
                                >
                                    {done ? (
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="size-3.5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={3}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <motion.path
                                                d="M5 12.5l4.5 4.5L19 7.5"
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{
                                                    duration: 0.3,
                                                    ease: EASE,
                                                }}
                                            />
                                        </svg>
                                    ) : (
                                        index + 1
                                    )}
                                </motion.span>
                            </span>
                            <span
                                className={cn(
                                    'text-sm transition-colors duration-300',
                                    active
                                        ? 'font-medium text-(--text-color)'
                                        : 'hidden text-(--text-gray-color) sm:inline',
                                )}
                            >
                                {step}
                            </span>
                        </span>
                        {index < steps.length - 1 && (
                            <span
                                aria-hidden="true"
                                className="relative mx-3 h-px flex-1 bg-(--border-color-strong)"
                            >
                                <motion.span
                                    className="absolute inset-y-0 left-0 w-full origin-left bg-(--accent-color)"
                                    initial={false}
                                    animate={{ scaleX: done ? 1 : 0 }}
                                    transition={{
                                        duration: DURATION.slow,
                                        ease: EASE,
                                    }}
                                />
                            </span>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}
