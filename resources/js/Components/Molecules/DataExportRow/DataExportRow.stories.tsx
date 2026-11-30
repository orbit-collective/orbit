import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import DataExportRow from './DataExportRow';

const meta = {
    title: 'Molecules/DataExportRow',
    component: DataExportRow,
    parameters: { layout: 'padded' },
    args: {
        icon: 'ListChecks',
        title: 'Issues',
        description: 'Titles, descriptions, status, priority and dates.',
        count: 128,
        maxCount: 400,
        status: 'idle',
        onDownload: fn(),
    },
} satisfies Meta<typeof DataExportRow>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Pick a format, then download. */
export const Default: Story = {
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByText('JSON'));
        await userEvent.click(
            canvas.getByRole('button', { name: 'Download Issues' }),
        );

        await expect(args.onDownload).toHaveBeenCalledWith('json');
    },
};

/** A row with options folds open under itself. */
export const WithOptions: Story = {
    args: {
        summary: 'My activity · All time',
        children: <p className="text-sm text-(--text-gray-color)">Options</p>,
    },
};

export const Preparing: Story = { args: { status: 'loading' } };
export const Downloaded: Story = { args: { status: 'done' } };
