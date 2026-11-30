import { motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import type { icons } from 'lucide-react';
import { useState } from 'react';
import AnimatedNumber from '@/Components/Atoms/AnimatedNumber/AnimatedNumber';
import Icon from '@/Components/Atoms/Icon/Icon';
import ToggleSwitch from '@/Components/Atoms/ToggleSwitch/ToggleSwitch';
import Collapse from '@/Components/Molecules/Collapse/Collapse';
import { PermissionDefinition } from '@/types/Roles';
import { DURATION, EASE } from '@/utils/motion';
import {
    getPermissionDescription,
    getPermissionLabel,
    getPermissionSectionLabel,
} from '@/utils/permissions';
import { SUCCESS_TINT } from '@/utils/tints';

interface PermissionGroupCardSection {
    section: string;
    permissions: PermissionDefinition[];
}

interface PermissionGroupCardProps {
    label: string;
    icon: keyof typeof icons;
    sections: PermissionGroupCardSection[];
    permissionIds: number[];
    enabledIds: number[];
    canEdit: boolean;
    forceExpanded: boolean;
    onToggle: (permissionId: number, enabled: boolean) => void;
    onSetAll: (permissionIds: number[], enable: boolean) => void;
}

export default function PermissionGroupCard({
    label,
    icon,
    sections,
    permissionIds,
    enabledIds,
    canEdit,
    forceExpanded,
    onToggle,
    onSetAll,
}: PermissionGroupCardProps) {
    const { t } = useLaravelReactI18n();
    const [expanded, setExpanded] = useState(true);
    const isExpanded = forceExpanded || expanded;

    const enabledCount = permissionIds.filter((id) =>
        enabledIds.includes(id),
    ).length;
    const ratio =
        permissionIds.length === 0
            ? 0
            : Math.round((enabledCount / permissionIds.length) * 100);
    const isComplete =
        permissionIds.length > 0 && enabledCount === permissionIds.length;

    return (
        <div className="@container overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-color) transition-colors">
            <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="flex w-full flex-wrap items-center gap-x-3 gap-y-2.5 px-4 py-3 text-left transition-colors hover:bg-(--bg-light-color-hover)"
            >
                <div className="order-1 flex min-w-0 flex-1 items-center gap-2.5">
                    <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            isComplete
                                ? `${SUCCESS_TINT} text-(--success-color)`
                                : 'bg-(--accent-color-opacity) text-(--accent-color)'
                        }`}
                    >
                        <Icon name={icon} size={13} />
                    </span>
                    <span className="truncate text-sm font-semibold text-(--text-color)">
                        {label}
                    </span>
                    <span className="shrink-0 text-xs text-(--text-gray-color)">
                        <AnimatedNumber
                            value={enabledCount}
                            format={(n) =>
                                `${Math.round(n)}/${permissionIds.length}`
                            }
                        />
                    </span>
                </div>
                {/* Narrow card: this is a second line under the title, the bar filling what the buttons leave. */}
                <div className="order-3 flex w-full items-center gap-3 @md:order-2 @md:w-auto">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-(--bg-light-color) @md:w-16 @md:flex-none">
                        <motion.div
                            data-testid="ratio-bar"
                            data-ratio={ratio}
                            className="h-full rounded-full bg-(--accent-color)"
                            initial={{ width: 0 }}
                            animate={{ width: `${ratio}%` }}
                            transition={{
                                duration: DURATION.slow,
                                ease: EASE,
                            }}
                        />
                    </div>
                    {canEdit && (
                        <div
                            className="flex shrink-0 items-center gap-2 text-[11px] font-medium whitespace-nowrap"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => onSetAll(permissionIds, true)}
                                className="text-(--accent-color) hover:underline"
                            >
                                {t('permission_group_card.all')}
                            </button>
                            <span className="text-(--text-gray-color)">/</span>
                            <button
                                type="button"
                                onClick={() => onSetAll(permissionIds, false)}
                                className="text-(--text-gray-color) hover:text-(--text-color)"
                            >
                                {t('permission_group_card.none')}
                            </button>
                        </div>
                    )}
                </div>
                {!forceExpanded && (
                    <Icon
                        name="ChevronDown"
                        size={14}
                        className={`order-2 shrink-0 text-(--text-gray-color) transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] @md:order-3 ${
                            isExpanded ? 'rotate-180' : ''
                        }`}
                    />
                )}
            </button>

            <Collapse open={isExpanded}>
                <div className="divide-y divide-(--border-color) border-t border-(--border-color)">
                    {sections.map((section) => (
                        <div key={section.section} className="px-4 py-3">
                            {section.section !== 'General' && (
                                <p className="mb-2 text-[10px] font-semibold tracking-wider text-(--text-gray-color) uppercase">
                                    {getPermissionSectionLabel(
                                        section.section,
                                        t,
                                    )}
                                </p>
                            )}
                            <div className="space-y-2.5">
                                {section.permissions.map((permission) => (
                                    <div
                                        key={permission.id}
                                        className="flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm text-(--text-color)">
                                                {getPermissionLabel(
                                                    permission,
                                                    t,
                                                )}
                                            </p>
                                            <p className="text-xs text-(--text-gray-color)">
                                                {getPermissionDescription(
                                                    permission,
                                                    t,
                                                )}
                                            </p>
                                        </div>
                                        <ToggleSwitch
                                            checked={enabledIds.includes(
                                                permission.id,
                                            )}
                                            disabled={!canEdit}
                                            onChange={(checked) =>
                                                onToggle(permission.id, checked)
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Collapse>
        </div>
    );
}
