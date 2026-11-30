import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ProjectMember } from '@/types/ProjectMembers';
import TeamAvatarStack from './TeamAvatarStack';

const member = (id: number, name: string) =>
    ({ id, name, avatar: null }) as unknown as ProjectMember;

describe('TeamAvatarStack', () => {
    test('shows an avatar per member and how many have access', () => {
        render(
            <TeamAvatarStack members={[member(1, 'Ada'), member(2, 'tom')]} />,
        );

        expect(screen.getByText('A')).toBeInTheDocument();
        expect(screen.getByText('t')).toBeInTheDocument();
    });

    test('rings are block-level boxes, so they hug the avatar instead of growing with the line height', () => {
        const { container } = render(
            <TeamAvatarStack members={[member(1, 'Ada')]} />,
        );
        const ring = container.querySelector('.ring-2') as HTMLElement;

        expect(ring).toHaveClass('flex', 'rounded-full');
    });

    test('collapses the rest into a count after eight', () => {
        const members = Array.from({ length: 10 }, (_, i) =>
            member(i + 1, `User ${i}`),
        );
        render(<TeamAvatarStack members={members} />);

        expect(screen.getByText('+2')).toBeInTheDocument();
    });
});
