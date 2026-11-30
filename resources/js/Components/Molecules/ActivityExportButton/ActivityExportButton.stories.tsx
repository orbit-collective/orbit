import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, within } from 'storybook/test';
import ActivityExportButton from './ActivityExportButton';

const meta = {
    title: 'Molecules/ActivityExportButton',
    component: ActivityExportButton,
    parameters: { layout: 'centered' },
} satisfies Meta<typeof ActivityExportButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opens a CSV / JSON choice. */
export const Default: Story = {
    play: async ({ canvasElement }) => {
        await userEvent.click(
            within(canvasElement).getByRole('button', { name: /Export/ }),
        );

        await expect(await screen.findByText('CSV')).toBeInTheDocument();
        await expect(screen.getByText('JSON')).toBeInTheDocument();
    },
};

/** Exports everything logged in one project instead of the person's own activity. */
export const ForAProject: Story = { args: { projectId: 1 } };
