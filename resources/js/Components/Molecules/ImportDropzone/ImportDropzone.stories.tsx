import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import ImportDropzone from './ImportDropzone';

const meta = {
    title: 'Molecules/ImportDropzone',
    component: ImportDropzone,
    parameters: { layout: 'padded' },
    args: { label: 'Issues file', onPick: fn() },
} satisfies Meta<typeof ImportDropzone>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover or drag a file over it: the sheets lean in and the border marches. */
export const Default: Story = {};
