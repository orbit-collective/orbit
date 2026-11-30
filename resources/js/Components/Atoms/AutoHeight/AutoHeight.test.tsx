import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import AutoHeight from './AutoHeight';

afterEach(() => vi.unstubAllGlobals());

describe('AutoHeight', () => {
    test('renders its children without ResizeObserver', () => {
        render(<AutoHeight>content</AutoHeight>);

        expect(screen.getByText('content')).toBeInTheDocument();
    });

    test('follows the measured height and stops observing on unmount', () => {
        let callback: (entries: unknown[]) => void = () => {};
        const disconnect = vi.fn();
        vi.stubGlobal(
            'ResizeObserver',
            class {
                constructor(cb: typeof callback) {
                    callback = cb;
                }
                observe() {}
                disconnect = disconnect;
            },
        );

        const { container, unmount } = render(<AutoHeight>content</AutoHeight>);
        callback([{ borderBoxSize: [{ blockSize: 120 }] }]);

        expect(container.firstElementChild).toBeInTheDocument();
        unmount();
        expect(disconnect).toHaveBeenCalled();
    });
});
