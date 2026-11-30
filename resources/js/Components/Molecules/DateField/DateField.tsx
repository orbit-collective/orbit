import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '@/Components/Atoms/Icon/Icon';
import Calendar from '@/Components/Molecules/Calendar/Calendar';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/focusRing';
import {
    formatDateKey,
    formatWeekdayDate,
    intlLocale,
    parseDateKey,
} from '@/utils/time';

interface DateFieldProps {
    /** Names the field ("From", "To"). */
    label: string;
    /** "YYYY-MM-DD", or empty for no date. */
    value: string;
    /** Nothing earlier than this can be picked. */
    minDate?: string;
    onChange: (value: string) => void;
}

/**
 * A date as a field: shows the date (or what it is for) and opens the app's
 * own Calendar in the overlay the issue page uses. A small cross clears it.
 */
export default function DateField({
    label,
    value,
    minDate,
    onChange,
}: DateFieldProps) {
    const { t, currentLocale } = useLaravelReactI18n();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <>
            <span
                className={cn(
                    'flex min-w-0 flex-1 items-center rounded-lg border border-solid bg-(--bg-color) transition-colors duration-200',
                    open
                        ? 'border-(--accent-color)'
                        : 'border-(--border-color) hover:border-(--border-color-strong)',
                )}
            >
                <button
                    type="button"
                    aria-label={label}
                    aria-haspopup="dialog"
                    onClick={() => setOpen(true)}
                    className={cn(
                        'flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs',
                        FOCUS_RING,
                        value
                            ? 'text-(--text-color)'
                            : 'text-(--text-muted-color)',
                    )}
                >
                    <Icon
                        name="CalendarDays"
                        size={13}
                        className="shrink-0 text-(--text-gray-color)"
                    />
                    <span className="truncate">
                        {value
                            ? formatWeekdayDate(
                                  value,
                                  intlLocale(currentLocale()),
                              )
                            : label}
                    </span>
                </button>
                {value && (
                    <button
                        type="button"
                        aria-label={t('date_field.clear', { label })}
                        onClick={() => onChange('')}
                        className="mr-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-(--text-muted-color) transition-colors hover:bg-(--bg-light-color-hover) hover:text-(--text-color)"
                    >
                        <Icon name="X" size={12} />
                    </button>
                )}
            </span>
            {open &&
                createPortal(
                    <div
                        className="fixed inset-0 z-100 flex items-center justify-center bg-(--overlay-color) backdrop-blur-[2px]"
                        onClick={close}
                    >
                        <div onClick={(event) => event.stopPropagation()}>
                            <Calendar
                                selectedDate={
                                    value ? parseDateKey(value) : undefined
                                }
                                minDate={
                                    minDate ? parseDateKey(minDate) : undefined
                                }
                                rangeStart={
                                    minDate ? parseDateKey(minDate) : undefined
                                }
                                onSelect={(date) => {
                                    onChange(formatDateKey(date));
                                    close();
                                }}
                                onClose={close}
                            />
                        </div>
                    </div>,
                    document.body,
                )}
        </>
    );
}
