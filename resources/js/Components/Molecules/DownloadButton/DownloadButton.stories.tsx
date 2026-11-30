import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import DownloadButton from './DownloadButton';

const meta = {
    title: 'Molecules/DownloadButton',
    component: DownloadButton,
    parameters: { layout: 'centered' },
    args: { status: 'idle', label: 'Download JSON', onClick: fn() },
} satisfies Meta<typeof DownloadButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Icon: Story = {};
export const Labelled: Story = { args: { labelled: true } };
export const Preparing: Story = { args: { labelled: true, status: 'loading' } };
export const Downloaded: Story = { args: { labelled: true, status: 'done' } };
