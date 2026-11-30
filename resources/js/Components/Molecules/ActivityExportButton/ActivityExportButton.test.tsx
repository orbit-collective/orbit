import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import ActivityExportButton from './ActivityExportButton';

const download = vi.fn();
let status = 'idle';
vi.mock('@/hooks/useExportDownload', () => ({
    useExportDownload: () => ({ status, download }),
}));

beforeEach(() => {
    vi.clearAllMocks();
    status = 'idle';
});

describe('ActivityExportButton', () => {
    test("downloads the user's own activity as the chosen format", async () => {
        render(<ActivityExportButton />);

        await userEvent.click(screen.getByRole('button', { name: /Export/ }));
        await userEvent.click(await screen.findByText('JSON'));

        expect(download).toHaveBeenCalledWith(
            '/export/activity?format=json',
            'orbit-activity.json',
        );
    });

    test('scopes the export to a project', async () => {
        render(<ActivityExportButton projectId={7} />);

        await userEvent.click(screen.getByRole('button', { name: /Export/ }));
        await userEvent.click(await screen.findByText('CSV'));

        expect(download).toHaveBeenCalledWith(
            '/export/activity?format=csv&project=7',
            'orbit-activity.csv',
        );
    });

    test('is disabled while a file is being prepared', () => {
        status = 'loading';
        render(<ActivityExportButton />);

        expect(screen.getByRole('button', { name: /Export/ })).toBeDisabled();
    });

    test('confirms a finished export', () => {
        status = 'done';
        render(<ActivityExportButton />);

        expect(
            screen.getByRole('button', { name: /Exported/ }),
        ).toBeInTheDocument();
    });
});
