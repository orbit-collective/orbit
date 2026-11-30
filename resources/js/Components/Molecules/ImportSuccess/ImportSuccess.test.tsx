import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import ImportSuccess from './ImportSuccess';

describe('ImportSuccess', () => {
    test('announces the count and what it was', () => {
        render(
            <ImportSuccess
                imported={7}
                caption="issues imported into Roadmap"
            />,
        );

        expect(screen.getByRole('status')).toHaveTextContent('7');
        expect(screen.getByRole('status')).toHaveTextContent(
            'issues imported into Roadmap',
        );
    });

    test('shows the note and the details under it', () => {
        render(
            <ImportSuccess
                imported={1}
                caption="x"
                note="2 could not be imported."
            >
                <button>Open</button>
            </ImportSuccess>,
        );

        expect(
            screen.getByText('2 could not be imported.'),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Open' }),
        ).toBeInTheDocument();
    });
});
