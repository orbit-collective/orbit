import type { Meta, StoryObj } from '@storybook/react-vite';
import ImportSuccess from './ImportSuccess';

const meta = {
    title: 'Molecules/ImportSuccess',
    component: ImportSuccess,
    parameters: { layout: 'padded' },
    args: { imported: 42, caption: 'issues imported into Roadmap' },
} satisfies Meta<typeof ImportSuccess>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithFailures: Story = {
    args: { note: '3 could not be imported.' },
};
