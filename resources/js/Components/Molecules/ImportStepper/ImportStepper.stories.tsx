import type { Meta, StoryObj } from '@storybook/react-vite';
import ImportStepper from './ImportStepper';

const meta = {
    title: 'Molecules/ImportStepper',
    component: ImportStepper,
    parameters: { layout: 'padded' },
    args: {
        label: 'Import steps',
        steps: ['Choose a file', 'Review', 'Done'],
        current: 0,
    },
} satisfies Meta<typeof ImportStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Choose: Story = {};
export const Review: Story = { args: { current: 1 } };
export const Done: Story = { args: { current: 2 } };
