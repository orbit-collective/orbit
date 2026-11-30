import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import ChoiceChips from './ChoiceChips';

const options = [
    { value: 'a', label: 'Alpha', color: '#f00' },
    { value: 'b', label: 'Beta', icon: 'User' as const },
];

describe('ChoiceChips', () => {
    test('marks the chosen chip and reports a pick', async () => {
        const onChange = vi.fn();
        render(
            <ChoiceChips
                label="Scope"
                options={options}
                value="a"
                onChange={onChange}
            />,
        );

        expect(
            screen.getByRole('radiogroup', { name: 'Scope' }),
        ).toBeInTheDocument();
        expect(screen.getByRole('radio', { name: 'Alpha' })).toBeChecked();

        await userEvent.click(screen.getByRole('radio', { name: 'Beta' }));
        expect(onChange).toHaveBeenCalledWith('b');
    });

    test('a disabled group cannot be changed', async () => {
        const onChange = vi.fn();
        render(
            <ChoiceChips
                disabled
                label="Scope"
                options={options}
                value="a"
                onChange={onChange}
            />,
        );

        await userEvent.click(screen.getByRole('radio', { name: 'Beta' }));
        expect(onChange).not.toHaveBeenCalled();
    });
});
