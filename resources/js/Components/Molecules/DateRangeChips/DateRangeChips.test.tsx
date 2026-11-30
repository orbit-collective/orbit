import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { formatDateKey } from '@/utils/time';
import DateRangeChips from './DateRangeChips';

vi.mock('@/Components/Molecules/Calendar/Calendar', () => ({
    default: ({
        onSelect,
        minDate,
    }: {
        onSelect: (date: Date) => void;
        minDate?: Date;
    }) => (
        <div data-testid="calendar" data-min={minDate ? 'yes' : ''}>
            <button onClick={() => onSelect(new Date(2026, 0, 1))}>
                pick jan 1
            </button>
            <button onClick={() => onSelect(new Date(2026, 1, 1))}>
                pick feb 1
            </button>
        </div>
    ),
}));

const iso = (offset: number) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    return formatDateKey(date);
};

describe('DateRangeChips', () => {
    test('empty dates mean all time', () => {
        render(<DateRangeChips from="" to="" onChange={vi.fn()} />);

        expect(screen.getByRole('radio', { name: 'All time' })).toBeChecked();
    });

    test('a preset fills in the dates', async () => {
        const onChange = vi.fn();
        render(<DateRangeChips from="" to="" onChange={onChange} />);

        await userEvent.click(screen.getByRole('radio', { name: '30 days' }));

        expect(onChange).toHaveBeenCalledWith({ from: iso(-30), to: iso(0) });
    });

    test('all time clears them', async () => {
        const onChange = vi.fn();
        render(
            <DateRangeChips from={iso(-7)} to={iso(0)} onChange={onChange} />,
        );

        expect(screen.getByRole('radio', { name: '7 days' })).toBeChecked();
        await userEvent.click(screen.getByRole('radio', { name: 'All time' }));

        expect(onChange).toHaveBeenCalledWith({ from: '', to: '' });
    });

    test('other dates show a custom chip and pick one end at a time', async () => {
        const onChange = vi.fn();
        render(
            <DateRangeChips
                from="2025-12-01"
                to="2026-03-01"
                onChange={onChange}
            />,
        );

        expect(screen.getByRole('radio', { name: 'Custom' })).toBeChecked();

        await userEvent.click(screen.getByRole('button', { name: 'From' }));
        await userEvent.click(screen.getByText('pick jan 1'));
        expect(onChange).toHaveBeenLastCalledWith({
            from: '2026-01-01',
            to: '2026-03-01',
        });

        await userEvent.click(screen.getByRole('button', { name: 'To' }));
        await userEvent.click(screen.getByText('pick feb 1'));
        expect(onChange).toHaveBeenLastCalledWith({
            from: '2025-12-01',
            to: '2026-02-01',
        });
    });

    test('a start after the end drops the end', async () => {
        const onChange = vi.fn();
        render(
            <DateRangeChips
                from="2025-12-01"
                to="2026-01-15"
                onChange={onChange}
            />,
        );

        await userEvent.click(screen.getByRole('button', { name: 'From' }));
        await userEvent.click(screen.getByText('pick feb 1'));

        expect(onChange).toHaveBeenCalledWith({ from: '2026-02-01', to: '' });
    });
});
