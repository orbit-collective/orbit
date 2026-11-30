import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import DateRangeChips from './DateRangeChips';

const meta = {
    title: 'Molecules/DateRangeChips',
    component: DateRangeChips,
    parameters: { layout: 'centered' },
    args: { from: '', to: '', onChange: () => {} },
} satisfies Meta<typeof DateRangeChips>;

export default meta;
type Story = StoryObj<typeof meta>;

function Controlled() {
    const [range, setRange] = useState({ from: '', to: '' });

    return <DateRangeChips {...range} onChange={setRange} />;
}

export const Default: Story = { render: () => <Controlled /> };
