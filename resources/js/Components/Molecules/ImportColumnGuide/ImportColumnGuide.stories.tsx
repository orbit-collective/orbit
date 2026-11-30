import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import ImportColumnGuide from './ImportColumnGuide';

const meta = {
    title: 'Molecules/ImportColumnGuide',
    component: ImportColumnGuide,
    parameters: { layout: 'padded' },
} satisfies Meta<typeof ImportColumnGuide>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover a column header: its column lights up and is explained underneath. */
export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.hover(canvas.getByRole('button', { name: 'status' }));

        const readout = within(
            canvasElement.querySelector('[aria-live="polite"]') as HTMLElement,
        );

        await expect(
            await readout.findByText(/workflow, or one of todo/),
        ).toBeInTheDocument();
    },
};
