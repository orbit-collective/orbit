import { describe, expect, test, vi } from 'vitest';
import {
    exportUrl,
    filenameFromDisposition,
    formatFileSize,
    saveBlob,
} from './dataTransfer';

describe('exportUrl', () => {
    test('builds the path with only the options that are set', () => {
        expect(exportUrl('activity')).toBe('/export/activity');
        expect(exportUrl('issues', { format: 'json', project: 4 })).toBe(
            '/export/issues?format=json&project=4',
        );
        expect(
            exportUrl('activity', {
                format: 'csv',
                project: null,
                from: '2026-01-01',
                to: '2026-02-01',
            }),
        ).toBe('/export/activity?format=csv&from=2026-01-01&to=2026-02-01');
    });
});

describe('filenameFromDisposition', () => {
    test('reads a quoted, plain or UTF-8 file name', () => {
        expect(
            filenameFromDisposition('attachment; filename="orbit-a.csv"'),
        ).toBe('orbit-a.csv');
        expect(filenameFromDisposition('attachment; filename=b.json')).toBe(
            'b.json',
        );
        expect(
            filenameFromDisposition("attachment; filename*=UTF-8''c%20d.csv"),
        ).toBe('c d.csv');
    });

    test('is null without a header', () => {
        expect(filenameFromDisposition(undefined)).toBeNull();
        expect(filenameFromDisposition('inline')).toBeNull();
    });
});

describe('formatFileSize', () => {
    test('picks the unit', () => {
        expect(formatFileSize(812)).toBe('812 B');
        expect(formatFileSize(12 * 1024 + 410)).toBe('12.4 KB');
        expect(formatFileSize(1.5 * 1024 * 1024)).toBe('1.5 MB');
    });
});

describe('saveBlob', () => {
    test('clicks a temporary link carrying the file name and cleans up', () => {
        vi.useFakeTimers();
        const create = vi.fn(() => 'blob:x');
        const revoke = vi.fn();
        Object.assign(URL, {
            createObjectURL: create,
            revokeObjectURL: revoke,
        });
        const click = vi
            .spyOn(HTMLAnchorElement.prototype, 'click')
            .mockImplementation(() => {});

        saveBlob(new Blob(['a']), 'file.csv');

        expect(click).toHaveBeenCalledTimes(1);
        expect(document.querySelector('a[download]')).toBeNull();
        vi.advanceTimersByTime(1000);
        expect(revoke).toHaveBeenCalledWith('blob:x');
        click.mockRestore();
        vi.useRealTimers();
    });
});
