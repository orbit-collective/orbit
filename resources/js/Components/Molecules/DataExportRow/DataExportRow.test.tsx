import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import DataExportRow from './DataExportRow';

const base = {
    icon: 'ListChecks' as const,
    title: 'Issues',
    description: 'All of them',
    status: 'idle' as const,
};

describe('DataExportRow', () => {
    test('shows the text and count, and downloads in the chosen format', async () => {
        const onDownload = vi.fn();
        render(
            <DataExportRow
                {...base}
                count={12}
                maxCount={40}
                onDownload={onDownload}
            />,
        );

        expect(screen.getByText('All of them')).toBeInTheDocument();
        expect(screen.getByText('12')).toBeInTheDocument();

        await userEvent.click(
            screen.getByRole('button', { name: 'Download Issues' }),
        );
        expect(onDownload).toHaveBeenLastCalledWith('csv');

        await userEvent.click(screen.getByText('JSON'));
        await userEvent.click(
            screen.getByRole('button', { name: 'Download Issues' }),
        );
        expect(onDownload).toHaveBeenLastCalledWith('json');
    });

    test('a row without options is not foldable', () => {
        render(<DataExportRow {...base} onDownload={vi.fn()} />);

        expect(
            screen.queryByRole('button', { expanded: false }),
        ).not.toBeInTheDocument();
    });

    test('a row with options folds open, and its summary replaces the description', async () => {
        render(
            <DataExportRow
                {...base}
                summary="My activity · All time"
                onDownload={vi.fn()}
            >
                <p>scope here</p>
            </DataExportRow>,
        );

        expect(screen.getByText('My activity · All time')).toBeInTheDocument();
        expect(screen.queryByText('All of them')).not.toBeInTheDocument();

        const toggle = screen.getByRole('button', { expanded: false });
        await userEvent.click(toggle);

        expect(toggle).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByText('scope here')).toBeVisible();
    });

    test('a single format has no switch', () => {
        render(
            <DataExportRow {...base} formats={['json']} onDownload={vi.fn()} />,
        );

        expect(screen.queryByRole('group')).not.toBeInTheDocument();
        expect(screen.getByText('JSON')).toBeInTheDocument();
    });
});
