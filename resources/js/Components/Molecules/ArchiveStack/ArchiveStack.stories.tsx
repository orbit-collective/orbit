import type { Meta, StoryObj } from '@storybook/react-vite';
import ArchiveStack from './ArchiveStack';

const meta = {
    title: 'Molecules/ArchiveStack',
    component: ArchiveStack,
    parameters: { layout: 'centered' },
    args: { status: 'idle' },
} satisfies Meta<typeof ArchiveStack>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover to fan the sheets out. */
export const Default: Story = {};
export const Preparing: Story = { args: { status: 'loading' } };
