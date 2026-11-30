import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import DownloadButton from './DownloadButton';

describe('DownloadButton', () => {
    test('is a named icon button that downloads on click', async () => {
        const onClick = vi.fn();
        render(
            <DownloadButton
                status="idle"
                label="Download Issues"
                onClick={onClick}
            />,
        );

        await userEvent.click(
            screen.getByRole('button', { name: 'Download Issues' }),
        );

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    test('a labelled one shows its text', () => {
        render(
            <DownloadButton
                labelled
                status="idle"
                label="Download JSON"
                onClick={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('button', { name: 'Download JSON' }),
        ).toBeInTheDocument();
    });

    test('locks and says so while preparing', () => {
        render(
            <DownloadButton
                labelled
                status="loading"
                label="Download JSON"
                onClick={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('button', { name: /Preparing/ }),
        ).toBeDisabled();
    });

    test('confirms a saved file', () => {
        render(
            <DownloadButton
                labelled
                status="done"
                label="Download JSON"
                onClick={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('button', { name: /Downloaded/ }),
        ).toBeEnabled();
    });
});
