import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentProps, useState } from 'react';
import ChoiceChips from './ChoiceChips';

const meta = {
    title: 'Molecules/ChoiceChips',
    component: ChoiceChips,
    parameters: { layout: 'centered' },
    args: {
        label: 'Scope',
        value: 'mine',
        onChange: () => {},
        options: [
            { value: 'mine', label: 'My activity', icon: 'User' },
            { value: '1', label: 'Roadmap', color: '#6366f1' },
            { value: '2', label: 'Website', color: '#22c55e' },
        ],
    },
} satisfies Meta<typeof ChoiceChips>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The accent pill glides to the chip you pick. */
function Controlled(props: ComponentProps<typeof ChoiceChips>) {
    const [value, setValue] = useState(props.value);

    return <ChoiceChips {...props} value={value} onChange={setValue} />;
}

export const Default: Story = {
    render: (args) => <Controlled {...args} />,
};
