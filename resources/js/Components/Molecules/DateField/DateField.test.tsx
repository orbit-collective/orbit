import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import DateField from './DateField';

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

describe('DateField', () => {
    test('shows what it is for until a date is set', () => {
        render(<DateField label="From" value="" onChange={vi.fn()} />);

        expect(screen.getByRole('button', { name: 'From' })).toHaveTextContent(
            'From',
        );
        expect(
            screen.queryByRole('button', { name: /clear/ }),
        ).not.toBeInTheDocument();
    });

    test('opens the app calendar and reports the picked day as YYYY-MM-DD', async () => {
        const onChange = vi.fn();
        render(<DateField label="From" value="" onChange={onChange} />);

        await userEvent.click(screen.getByRole('button', { name: 'From' }));
        await userEvent.click(screen.getByText('pick feb 1'));

        expect(onChange).toHaveBeenCalledWith('2026-02-01');
        expect(screen.queryByTestId('calendar')).not.toBeInTheDocument();
    });

    test('hands the minimum date to the calendar', async () => {
        render(
            <DateField
                label="To"
                value=""
                minDate="2026-01-01"
                onChange={vi.fn()}
            />,
        );

        await userEvent.click(screen.getByRole('button', { name: 'To' }));

        expect(screen.getByTestId('calendar')).toHaveAttribute(
            'data-min',
            'yes',
        );
    });

    test('closes on a click outside the calendar', async () => {
        render(<DateField label="From" value="" onChange={vi.fn()} />);

        await userEvent.click(screen.getByRole('button', { name: 'From' }));
        await userEvent.click(
            screen.getByTestId('calendar').parentElement!.parentElement!,
        );

        expect(screen.queryByTestId('calendar')).not.toBeInTheDocument();
    });

    test('shows the chosen date and clears it', async () => {
        const onChange = vi.fn();
        render(
            <DateField label="From" value="2026-01-05" onChange={onChange} />,
        );

        expect(screen.getByRole('button', { name: 'From' })).toHaveTextContent(
            '5',
        );

        await userEvent.click(
            screen.getByRole('button', { name: 'From: clear' }),
        );
        expect(onChange).toHaveBeenCalledWith('');
    });
});
