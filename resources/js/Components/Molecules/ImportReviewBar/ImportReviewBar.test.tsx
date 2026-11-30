import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import ImportReviewBar from './ImportReviewBar';

describe('ImportReviewBar', () => {
    test('describes the file and counts each kind of row', () => {
        render(<ImportReviewBar ready={8} warnings={3} failed={2} />);

        expect(
            screen.getByRole('img', {
                name: /8 rows import \(3 with warnings\) and 2 cannot/,
            }),
        ).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument();
        expect(screen.getByText('Clean')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText('2')).toBeInTheDocument();
    });

    test('an empty file does not divide by zero', () => {
        render(<ImportReviewBar ready={0} warnings={0} failed={0} />);

        expect(screen.getAllByText('0')).toHaveLength(3);
    });
});
