import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, test, vi } from 'vitest';
import SettingsExport from './Export';

vi.mock('@/Components/Organisms/SettingsLayout/SettingsLayout', () => ({
    default: ({
        tabId,
        children,
    }: {
        tabId: string;
        children: React.ReactNode;
    }) => (
        <div data-testid="layout" data-tab-id={tabId}>
            {children}
        </div>
    ),
}));

vi.mock(
    '@/Components/Organisms/AccountSettingsContent/AccountSettingsExportTab',
    () => ({
        default: (props: Record<string, unknown>) => (
            <div data-testid="tab" data-props={JSON.stringify(props)} />
        ),
    }),
);

describe('Settings SettingsExport page', () => {
    test('renders its tab inside the settings layout and forwards the data', () => {
        render(
            <SettingsExport
                exportCounts={{
                    issues: 1,
                    comments: 2,
                    activity: 3,
                    projects: 4,
                }}
                exportProjects={[{ id: 1, name: 'A', color: null }]}
                importProjects={[]}
            />,
        );

        expect(screen.getByTestId('layout')).toHaveAttribute(
            'data-tab-id',
            'export',
        );
        const props = JSON.parse(
            screen.getByTestId('tab').getAttribute('data-props')!,
        );
        expect(props.counts.activity).toBe(3);
        expect(props.exportProjects).toHaveLength(1);
        expect(props.importProjects).toEqual([]);
    });
});
