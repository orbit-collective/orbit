import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import ImportColumnGuide from './ImportColumnGuide';

/** jsdom has no layout: give the scroller a size so it can scroll. */
function scrollable(scrollLeft = 0) {
    const scroller = screen.getByRole('group', {
        name: 'title',
    }).parentElement!;
    const scrollBy = vi.fn();

    Object.defineProperty(scroller, 'scrollWidth', {
        value: 1000,
        configurable: true,
    });
    Object.defineProperty(scroller, 'clientWidth', {
        value: 400,
        configurable: true,
    });
    Object.defineProperty(scroller, 'scrollLeft', {
        value: scrollLeft,
        configurable: true,
    });
    scroller.scrollBy = scrollBy as never;
    fireEvent.scroll(scroller);

    return scrollBy;
}

/** The live line under the sheet (the tooltips repeat its text, hidden). */
const readout = () =>
    within(document.querySelector('[aria-live="polite"]') as HTMLElement);

describe('ImportColumnGuide', () => {
    test('starts on the title, the one required column, with the legend', () => {
        render(<ImportColumnGuide />);

        expect(screen.getByRole('button', { name: 'title' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
        expect(readout().getByText(/name of the issue/)).toBeInTheDocument();
        expect(screen.getAllByText('Required').length).toBeGreaterThan(1);
        expect(screen.getByText('Fix the login bug')).toBeInTheDocument();
    });

    test('hovering a header explains its column', async () => {
        render(<ImportColumnGuide />);

        await userEvent.hover(screen.getByRole('button', { name: 'status' }));

        expect(
            await readout().findByText(/workflow, or one of todo/),
        ).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'status' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    });

    test('hovering a sample value switches the column just the same', async () => {
        render(<ImportColumnGuide />);

        await userEvent.hover(screen.getByText('ada@acme.com'));

        expect(
            await readout().findByText(/name or email of a project member/),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'assignee' }),
        ).toHaveAttribute('aria-pressed', 'true');
    });

    test('clicking a header selects it too', async () => {
        render(<ImportColumnGuide />);

        await userEvent.click(screen.getByRole('button', { name: 'end_date' }));

        expect(
            await readout().findByText(/cannot be before the start date/),
        ).toBeInTheDocument();
    });

    test('every header carries the shared tooltip with its explanation, not a native title', () => {
        render(<ImportColumnGuide />);

        const header = screen.getByRole('button', { name: 'labels' });
        const tooltip = header.nextElementSibling as HTMLElement;

        expect(header).not.toHaveAttribute('title');
        expect(tooltip).toHaveAttribute('aria-hidden', 'true');
        expect(tooltip).toHaveTextContent(/separated by/);
        expect(tooltip.className).toContain('group-hover/tip:opacity-100');
    });

    test('the last columns open their tooltip toward the left', () => {
        render(<ImportColumnGuide />);

        expect(
            screen.getByRole('button', { name: 'end_date' }).nextElementSibling,
        ).toHaveClass('right-3');
        expect(
            screen.getByRole('button', { name: 'title' }).nextElementSibling,
        ).toHaveClass('left-3');
    });

    test('has no arrows or position track while everything fits', () => {
        render(<ImportColumnGuide />);

        expect(
            screen.queryByRole('button', { name: /Scroll columns/ }),
        ).not.toBeInTheDocument();
    });

    test('offers only the arrow toward what is hidden, and scrolls by most of a page', async () => {
        render(<ImportColumnGuide />);
        const scrollBy = scrollable(0);

        expect(
            await screen.findByRole('button', { name: 'Scroll columns right' }),
        ).toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Scroll columns left' }),
        ).not.toBeInTheDocument();

        await userEvent.click(
            screen.getByRole('button', { name: 'Scroll columns right' }),
        );

        expect(scrollBy).toHaveBeenCalledWith({
            left: 300,
            behavior: 'smooth',
        });
    });

    test('in the middle both arrows show, and left scrolls back', async () => {
        render(<ImportColumnGuide />);
        const scrollBy = scrollable(300);

        await userEvent.click(
            await screen.findByRole('button', { name: 'Scroll columns left' }),
        );

        expect(scrollBy).toHaveBeenCalledWith({
            left: -300,
            behavior: 'smooth',
        });
        expect(
            screen.getByRole('button', { name: 'Scroll columns right' }),
        ).toBeInTheDocument();
    });
});
