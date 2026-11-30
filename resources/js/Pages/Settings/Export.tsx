import AccountSettingsExportTab from '@/Components/Organisms/AccountSettingsContent/AccountSettingsExportTab';
import SettingsLayout from '@/Components/Organisms/SettingsLayout/SettingsLayout';
import { ExportCounts, TransferProject } from '@/types/DataTransfer';
import { Project } from '@/types/Projects';

interface SettingsExportProps {
    projects?: Project[];
    exportCounts?: ExportCounts;
    exportProjects?: TransferProject[];
    importProjects?: TransferProject[];
}

export default function SettingsExport({
    projects = [],
    exportCounts,
    exportProjects = [],
    importProjects = [],
}: SettingsExportProps) {
    return (
        <SettingsLayout tabId="export" projects={projects}>
            <AccountSettingsExportTab
                counts={exportCounts}
                exportProjects={exportProjects}
                importProjects={importProjects}
            />
        </SettingsLayout>
    );
}
