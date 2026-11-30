import { useLaravelReactI18n } from 'laravel-react-i18n';
import ChoiceChips from '@/Components/Molecules/ChoiceChips/ChoiceChips';
import DateField from '@/Components/Molecules/DateField/DateField';
import { formatDateKey } from '@/utils/time';

interface DateRangeChipsProps {
    from: string;
    to: string;
    onChange: (range: { from: string; to: string }) => void;
}

const PRESET_DAYS = { days_7: 7, days_30: 30, days_90: 90 } as const;

const iso = formatDateKey;

/** The preset the range equals today, if any. */
function activePreset(from: string, to: string): string {
    if (!from && !to) return 'all';

    for (const [key, days] of Object.entries(PRESET_DAYS)) {
        const start = new Date();
        start.setDate(start.getDate() - days);

        if (from === iso(start) && to === iso(new Date())) return key;
    }

    return 'custom';
}

/**
 * Picks a date range for an export: a few presets for the usual cases and the
 * two dates for anything else. Empty dates mean "everything".
 */
export default function DateRangeChips({
    from,
    to,
    onChange,
}: DateRangeChipsProps) {
    const { t } = useLaravelReactI18n();
    const preset = activePreset(from, to);

    const choose = (key: string) => {
        if (key === 'all') return onChange({ from: '', to: '' });

        const days = PRESET_DAYS[key as keyof typeof PRESET_DAYS];
        const start = new Date();
        start.setDate(start.getDate() - days);

        onChange({ from: iso(start), to: iso(new Date()) });
    };

    return (
        <div className="space-y-2">
            <ChoiceChips
                label={t('date_range_chips.label')}
                value={preset}
                onChange={choose}
                options={[
                    { value: 'all', label: t('date_range_chips.all') },
                    ...Object.keys(PRESET_DAYS).map((key) => ({
                        value: key,
                        label: t(`date_range_chips.${key}`),
                    })),
                    ...(preset === 'custom'
                        ? [
                              {
                                  value: 'custom',
                                  label: t('date_range_chips.custom'),
                              },
                          ]
                        : []),
                ]}
            />
            <div className="flex max-w-md items-center gap-2">
                <DateField
                    label={t('date_range_chips.from')}
                    value={from}
                    onChange={(value) =>
                        // A start after the end would be an empty range: drop the end.
                        onChange({
                            from: value,
                            to: value && to && value > to ? '' : to,
                        })
                    }
                />
                <span className="text-(--text-muted-color)" aria-hidden="true">
                    →
                </span>
                <DateField
                    label={t('date_range_chips.to')}
                    value={to}
                    minDate={from || undefined}
                    onChange={(value) => onChange({ from, to: value })}
                />
            </div>
        </div>
    );
}
