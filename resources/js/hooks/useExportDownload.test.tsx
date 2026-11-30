import { act, renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { useExportDownload } from './useExportDownload';

const addAlert = vi.fn();
vi.mock('@/context/AlertContext', () => ({
    useAlert: () => ({ addAlert }),
}));
vi.mock('axios');

const saveBlob = vi.fn();
vi.mock('@/utils/dataTransfer', async (original) => ({
    ...(await original<typeof import('@/utils/dataTransfer')>()),
    saveBlob: (...args: unknown[]) => saveBlob(...args),
}));

beforeEach(() => {
    vi.clearAllMocks();
});

describe('useExportDownload', () => {
    test('downloads under the server file name, then settles back to idle', async () => {
        vi.mocked(axios.get).mockResolvedValue({
            data: new Blob(['x']),
            headers: { 'content-disposition': 'attachment; filename="a.csv"' },
        });
        const { result } = renderHook(() => useExportDownload());

        await act(async () => {
            await result.current.download('/export/activity', 'fallback.csv');
        });

        expect(axios.get).toHaveBeenCalledWith('/export/activity', {
            responseType: 'blob',
        });
        expect(saveBlob).toHaveBeenCalledWith(expect.any(Blob), 'a.csv');
        expect(result.current.status).toBe('done');
        await waitFor(() => expect(result.current.status).toBe('idle'), {
            timeout: 4000,
        });
    });

    test('falls back to the given name', async () => {
        vi.mocked(axios.get).mockResolvedValue({
            data: new Blob(['x']),
            headers: {},
        });
        const { result } = renderHook(() => useExportDownload());

        await act(async () => {
            await result.current.download('/export/x', 'fallback.csv');
        });

        expect(saveBlob).toHaveBeenCalledWith(expect.any(Blob), 'fallback.csv');
    });

    test("shows the server's own refusal as a toast", async () => {
        vi.mocked(axios.get).mockRejectedValue({
            response: {
                data: new Blob([
                    JSON.stringify({ errors: { project: ['Nope.'] } }),
                ]),
            },
        });
        const { result } = renderHook(() => useExportDownload());

        await act(async () => {
            await result.current.download('/export/x', 'f.csv');
        });

        expect(addAlert).toHaveBeenCalledWith('Nope.', 'error');
        expect(result.current.status).toBe('idle');
        expect(saveBlob).not.toHaveBeenCalled();
    });

    test('uses a generic message when the body is unreadable', async () => {
        vi.mocked(axios.get).mockRejectedValue(new Error('offline'));
        const { result } = renderHook(() => useExportDownload());

        await act(async () => {
            await result.current.download('/export/x', 'f.csv');
        });

        expect(addAlert).toHaveBeenCalledWith(
            'The export could not be downloaded.',
            'error',
        );
    });
});
