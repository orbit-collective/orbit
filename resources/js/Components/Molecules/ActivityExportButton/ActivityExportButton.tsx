import { useLaravelReactI18n } from 'laravel-react-i18n';
import DropdownTrigger from '@/Components/Atoms/DropdownTrigger/DropdownTrigger';
import Icon from '@/Components/Atoms/Icon/Icon';
import Dropdown from '@/Components/Molecules/Dropdown/Dropdown';
import { useExportDownload } from '@/hooks/useExportDownload';
import { ExportFormat } from '@/types/DataTransfer';
import { cn } from '@/utils/cn';
import { exportUrl } from '@/utils/dataTransfer';

interface ActivityExportButtonProps {
    /** Export everything logged in this project; omitted, the person's own activity. */
    projectId?: number;
    className?: string;
}

/**
 * The "Export" button next to an activity feed: one click opens a CSV / JSON
 * choice, then the file downloads. The same export the Import & Export tab
 * offers, scoped to what the feed above it shows.
 */
export default function ActivityExportButton({
    projectId,
    className,
}: ActivityExportButtonProps) {
    const { t } = useLaravelReactI18n();
    const { status, download } = useExportDownload();
    const busy = status === 'loading';

    const run = (format: ExportFormat) =>
        download(
            exportUrl('activity', { format, project: projectId }),
            `orbit-activity.${format}`,
        );

    return (
        <Dropdown
            variant="menu"
            align="end"
            width={220}
            title={t('activity_export_button.title')}
            ariaLabel={t('activity_export_button.aria')}
            disabled={busy}
            options={[
                {
                    value: 'csv',
                    label: t('activity_export_button.csv'),
                    description: t('activity_export_button.csv_hint'),
                    icon: 'FileSpreadsheet',
                },
                {
                    value: 'json',
                    label: t('activity_export_button.json'),
                    description: t('activity_export_button.json_hint'),
                    icon: 'FileBraces',
                },
            ]}
            onSelect={(value) => run(value as ExportFormat)}
            trigger={({ isOpen }) => (
                <DropdownTrigger
                    variant="pill"
                    isOpen={isOpen}
                    disabled={busy}
                    className={cn('h-8 text-xs', className)}
                    label={
                        <>
                            <Icon
                                name={
                                    busy
                                        ? 'LoaderCircle'
                                        : status === 'done'
                                          ? 'Check'
                                          : 'Download'
                                }
                                size={13}
                                className={cn(busy && 'animate-spin')}
                            />
                            {status === 'done'
                                ? t('activity_export_button.done')
                                : t('activity_export_button.label')}
                        </>
                    }
                />
            )}
        />
    );
}
