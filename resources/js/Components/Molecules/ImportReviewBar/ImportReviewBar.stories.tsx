import type { Meta, StoryObj } from '@storybook/react-vite';
import ImportReviewBar from './ImportReviewBar';

const meta = {
    title: 'Molecules/ImportReviewBar',
    component: ImportReviewBar,
    parameters: { layout: 'padded' },
    args: { ready: 84, warnings: 12, failed: 6 },
} satisfies Meta<typeof ImportReviewBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllClean: Story = { args: { ready: 40, warnings: 0, failed: 0 } };
