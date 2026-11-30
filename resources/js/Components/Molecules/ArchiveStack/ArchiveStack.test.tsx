import { render } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import ArchiveStack from './ArchiveStack';

describe('ArchiveStack', () => {
    test('is decorative: hidden from assistive technology', () => {
        const { container } = render(<ArchiveStack status="idle" />);

        expect(container.firstElementChild).toHaveAttribute(
            'aria-hidden',
            'true',
        );
    });

    test('renders while a file is prepared', () => {
        const { container } = render(<ArchiveStack status="loading" />);

        expect(container.firstElementChild?.children).toHaveLength(3);
    });
});
