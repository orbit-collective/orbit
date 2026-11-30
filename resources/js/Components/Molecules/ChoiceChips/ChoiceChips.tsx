import { motion } from 'framer-motion';
import type { icons } from 'lucide-react';
import { useId } from 'react';
import Icon from '@/Components/Atoms/Icon/Icon';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/focusRing';
import { SPRING } from '@/utils/motion';

interface ChoiceChip {
    value: string;
    label: string;
    icon?: keyof typeof icons;
    /** A dot in the project's color, in front of the label. */
    color?: string | null;
}

interface ChoiceChipsProps {
    /** Names the group for assistive technology. */
    label: string;
    options: ChoiceChip[];
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    className?: string;
}

/**
 * A wrapping row of mutually exclusive chips. The accent pill glides from the
 * chip that was picked to the next one. Used where a dropdown would hide a
 * short list: export scope, the project to import into.
 */
export default function ChoiceChips({
    label,
    options,
    value,
    onChange,
    disabled = false,
    className,
}: ChoiceChipsProps) {
    const pill = useId();

    return (
        <div
            role="radiogroup"
            aria-label={label}
            className={cn('flex flex-wrap gap-1.5', className)}
        >
            {options.map((option) => {
                const selected = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={disabled}
                        onClick={() => onChange(option.value)}
                        className={cn(
                            'relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60',
                            FOCUS_RING,
                            selected
                                ? 'border-transparent text-white'
                                : 'border-(--border-color) text-(--text-gray-color) hover:border-(--border-color-strong) hover:text-(--text-color)',
                        )}
                    >
                        {selected && (
                            <motion.span
                                layoutId={pill}
                                transition={SPRING}
                                className="absolute inset-0 rounded-full bg-(--accent-color)"
                            />
                        )}
                        {option.color ? (
                            <span
                                className="relative size-2 shrink-0 rounded-full"
                                style={{ backgroundColor: option.color }}
                            />
                        ) : (
                            option.icon && (
                                <Icon
                                    name={option.icon}
                                    size={13}
                                    className="relative shrink-0"
                                />
                            )
                        )}
                        <span className="relative truncate">
                            {option.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
