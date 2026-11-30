import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import DateField from './DateField';

const meta = {
    title: 'Molecules/DateField',
    component: DateField,
    parameters: { layout: 'centered' },
    args: { label: 'From', value: '', onChange: () => {} },
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

function Controlled({ label }: { label: string }) {
    const [value, setValue] = useState('');

    return (
        <div className="w-56">
            <DateField label={label} value={value} onChange={setValue} />
        </div>
    );
}

/** Opens the app's own calendar; the cross clears the date. */
export const Default: Story = { render: () => <Controlled label="From" /> };
