import axios from 'axios';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { useCallback, useEffect, useState } from 'react';
import { useAlert } from '@/context/AlertContext';
import { requestErrorMessage } from '@/hooks/useDevelopmentResource';
import { ImportPreview, ImportResult } from '@/types/DataTransfer';

export type ImportPhase = 'empty' | 'reading' | 'review' | 'importing' | 'done';

function formData(file: File, projectId: number): FormData {
    const body = new FormData();

    body.append('file', file);
    body.append('project_id', String(projectId));

    return body;
}

/**
 * The import flow of the Import & Export tab: choose a file, read it (a
 * preview that writes nothing, run again whenever the file or the target
 * project changes), review, then import. `phase` says where the person is;
 * a refusal (unreadable file, no permission) goes back a step with a toast.
 */
export function useIssueImport(initialProjectId: number | null) {
    const { t } = useLaravelReactI18n();
    const { addAlert } = useAlert();
    const [projectId, setProjectId] = useState(initialProjectId);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<ImportPreview | null>(null);
    const [result, setResult] = useState<ImportResult | null>(null);
    const [phase, setPhase] = useState<ImportPhase>('empty');

    useEffect(() => {
        if (!file || projectId === null) return;

        let current = true;

        setPhase('reading');
        setPreview(null);

        axios
            .post<ImportPreview>(
                '/import/issues/preview',
                formData(file, projectId),
            )
            .then((response) => {
                if (!current) return;
                setPreview(response.data);
                setPhase('review');
            })
            .catch((error) => {
                if (!current) return;
                addAlert(
                    requestErrorMessage(error, t('issue_import_panel.failed')),
                    'error',
                );
                setFile(null);
                setPhase('empty');
            });

        return () => {
            current = false;
        };
    }, [file, projectId, addAlert, t]);

    const confirm = useCallback(async () => {
        if (!file || projectId === null) return;

        setPhase('importing');

        try {
            const response = await axios.post<ImportResult>(
                '/import/issues',
                formData(file, projectId),
            );

            setResult(response.data);
            setPhase('done');
        } catch (error) {
            addAlert(
                requestErrorMessage(error, t('issue_import_panel.failed')),
                'error',
            );
            setPhase('review');
        }
    }, [file, projectId, addAlert, t]);

    const reset = useCallback(() => {
        setFile(null);
        setPreview(null);
        setResult(null);
        setPhase('empty');
    }, []);

    return {
        phase,
        file,
        preview,
        result,
        projectId,
        setProjectId,
        choose: setFile,
        confirm,
        reset,
    };
}
