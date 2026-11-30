import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import AutoHeight from './AutoHeight';

const meta = {
    title: 'Atoms/AutoHeight',
    component: AutoHeight,
    parameters: { layout: 'padded' },
    args: { children: null },
} satisfies Meta<typeof AutoHeight>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
    const [more, setMore] = useState(false);

    return (
        <AutoHeight>
            <button onClick={() => setMore((value) => !value)}>Toggle</button>
            {more && <p className="h-40">More content</p>}
        </AutoHeight>
    );
}

/** The box follows its content as it grows and shrinks. */
export const Default: Story = { render: () => <Demo /> };
