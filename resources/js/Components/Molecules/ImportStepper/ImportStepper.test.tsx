import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import ImportStepper from './ImportStepper';

const steps = ['Choose', 'Review', 'Done'];

describe('ImportStepper', () => {
    test('marks the current step', () => {
        render(<ImportStepper label="Steps" steps={steps} current={1} />);

        expect(screen.getByRole('list', { name: 'Steps' })).toBeInTheDocument();
        expect(
            screen.getByRole('listitem', { current: 'step' }),
        ).toHaveTextContent('Review');
        expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    test('shows numbers for what is ahead and a check for what is behind', () => {
        const { container } = render(
            <ImportStepper label="Steps" steps={steps} current={1} />,
        );

        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText('2')).toBeInTheDocument();
        expect(container.querySelectorAll('svg path')).toHaveLength(1);
    });
});
