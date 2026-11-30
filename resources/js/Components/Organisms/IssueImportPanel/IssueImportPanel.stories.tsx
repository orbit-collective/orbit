import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import IssueImportPanel from './IssueImportPanel';

const meta = {
    title: 'Organisms/IssueImportPanel',
    component: IssueImportPanel,
    parameters: { layout: 'padded' },
    args: {
        projects: [
            { id: 1, name: 'Roadmap', color: '#6366f1' },
            { id: 2, name: 'Website', color: '#22c55e' },
        ],
    },
} satisfies Meta<typeof IssueImportPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Step one: pick a project, see the columns it understands, drop a file. */
export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('Drop a file here, or click to browse'),
        ).toBeInTheDocument();
        await expect(
            canvas.getByRole('radio', { name: 'Roadmap' }),
        ).toBeChecked();
    },
};

/** Nowhere to import into. */
export const NoProjects: Story = { args: { projects: [] } };
