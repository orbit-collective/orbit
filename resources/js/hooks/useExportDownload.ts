import axios from 'axios';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAlert } from '@/context/AlertContext';
import { filenameFromDisposition, saveBlob } from '@/utils/dataTransfer';

export type DownloadStatus = 'idle' | 'loading' | 'done';

const DONE_FOR_MS = 2400;

/** The server's own message from a failed download, whose body arrives as a blob. */
async function failureMessage(error: unknown): Promise<string | null> {
    const data = (error as { response?: { data?: unknown } })?.response?.data;

    if (!(data instanceof Blob)) return null;

    try {
        const body = JSON.parse(await data.text()) as {
            message?: string;
            errors?: Record<string, string[]>;
        };

        return (
            (body.errors ? Object.values(body.errors).flat()[0] : null) ??
            body.message ??
            null
        );
    } catch {
        return null;
    }
}

/**
 * Downloads a file from an export URL and tells the person how it went: the
 * status runs idle -> loading -> done (back to idle after a moment, so a
 * button can show a check) and a refusal comes up as a toast with the
 * server's own words.
 */
export function useExportDownload() {
    const { t } = useLaravelReactI18n();
    const { addAlert } = useAlert();
    const [status, setStatus] = useState<DownloadStatus>('idle');
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timer.current) clearTimeout(timer.current);
        },
        [],
    );

    const download = useCallback(
        async (url: string, fallbackName: string): Promise<boolean> => {
            if (timer.current) clearTimeout(timer.current);
            setStatus('loading');

            try {
                const response = await axios.get<Blob>(url, {
                    responseType: 'blob',
                });

                saveBlob(
                    response.data,
                    filenameFromDisposition(
                        response.headers?.['content-disposition'],
                    ) ?? fallbackName,
                );
                setStatus('done');
                timer.current = setTimeout(
                    () => setStatus('idle'),
                    DONE_FOR_MS,
                );

                return true;
            } catch (error) {
                setStatus('idle');
                addAlert(
                    (await failureMessage(error)) ??
                        t('export_download.failed'),
                    'error',
                );

                return false;
            }
        },
        [addAlert, t],
    );

    return { status, download };
}
