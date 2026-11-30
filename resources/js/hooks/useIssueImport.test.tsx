import { act, renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { useIssueImport } from './useIssueImport';

const addAlert = vi.fn();
vi.mock('@/context/AlertContext', () => ({
    useAlert: () => ({ addAlert }),
}));
vi.mock('axios');

const preview = {
    format: 'csv',
    total: 2,
    ready: 2,
    warnings: 0,
    failed: 0,
    rows: [],
    messages: [],
    truncated: false,
};
const file = () => new File(['title\nA\n'], 'issues.csv');

beforeEach(() => {
    vi.clearAllMocks();
});

describe('useIssueImport', () => {
    test('starts empty and reads a chosen file into a review', async () => {
        vi.mocked(axios.post).mockResolvedValue({ data: preview });
        const { result } = renderHook(() => useIssueImport(3));

        expect(result.current.phase).toBe('empty');

        act(() => result.current.choose(file()));
        await waitFor(() => expect(result.current.phase).toBe('review'));

        expect(axios.post).toHaveBeenCalledWith(
            '/import/issues/preview',
            expect.any(FormData),
        );
        const body = vi.mocked(axios.post).mock.calls[0][1] as FormData;
        expect(body.get('project_id')).toBe('3');
        expect(result.current.preview).toEqual(preview);
    });

    test('reads the file again when the target project changes', async () => {
        vi.mocked(axios.post).mockResolvedValue({ data: preview });
        const { result } = renderHook(() => useIssueImport(3));

        act(() => result.current.choose(file()));
        await waitFor(() => expect(result.current.phase).toBe('review'));
        act(() => result.current.setProjectId(5));
        await waitFor(() => expect(axios.post).toHaveBeenCalledTimes(2));

        const body = vi.mocked(axios.post).mock.calls[1][1] as FormData;
        expect(body.get('project_id')).toBe('5');
    });

    test('a refused file goes back to empty with a toast', async () => {
        vi.mocked(axios.post).mockRejectedValue({
            response: { data: { errors: { file: ['The file is empty.'] } } },
        });
        const { result } = renderHook(() => useIssueImport(3));

        act(() => result.current.choose(file()));
        await waitFor(() => expect(result.current.phase).toBe('empty'));

        expect(addAlert).toHaveBeenCalledWith('The file is empty.', 'error');
        expect(result.current.file).toBeNull();
    });

    test('confirming imports, and reset starts over', async () => {
        vi.mocked(axios.post)
            .mockResolvedValueOnce({ data: preview })
            .mockResolvedValueOnce({
                data: { imported: 2, failed: 0, messages: [] },
            });
        const { result } = renderHook(() => useIssueImport(3));

        act(() => result.current.choose(file()));
        await waitFor(() => expect(result.current.phase).toBe('review'));
        await act(async () => {
            await result.current.confirm();
        });

        expect(result.current.phase).toBe('done');
        expect(result.current.result?.imported).toBe(2);
        expect(axios.post).toHaveBeenLastCalledWith(
            '/import/issues',
            expect.any(FormData),
        );

        act(() => result.current.reset());
        expect(result.current.phase).toBe('empty');
        expect(result.current.result).toBeNull();
    });

    test('a failed import returns to the review with a toast', async () => {
        vi.mocked(axios.post)
            .mockResolvedValueOnce({ data: preview })
            .mockRejectedValueOnce(new Error('boom'));
        const { result } = renderHook(() => useIssueImport(3));

        act(() => result.current.choose(file()));
        await waitFor(() => expect(result.current.phase).toBe('review'));
        await act(async () => {
            await result.current.confirm();
        });

        expect(result.current.phase).toBe('review');
        expect(addAlert).toHaveBeenCalledWith(
            'The file could not be imported.',
            'error',
        );
    });
});
