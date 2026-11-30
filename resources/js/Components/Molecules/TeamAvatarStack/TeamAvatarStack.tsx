import { useLaravelReactI18n } from 'laravel-react-i18n';
import UserAvatar from '@/Components/Molecules/UserAvatar/UserAvatar';
import { ProjectMember } from '@/types/ProjectMembers';

interface TeamAvatarStackProps {
    members: ProjectMember[];
}

export default function TeamAvatarStack({ members }: TeamAvatarStackProps) {
    const { tChoice } = useLaravelReactI18n();
    const visible = members.slice(0, 8);
    const overflow = members.length - visible.length;

    return (
        <div className="flex items-center gap-4 px-4 py-4 sm:px-5">
            <div className="flex -space-x-2">
                {visible.map((member) => (
                    <div
                        key={member.id}
                        className="flex rounded-full ring-2 ring-(--surface-color)"
                    >
                        <UserAvatar
                            userId={member.id}
                            src={member.avatar ?? undefined}
                            initials={member.name.charAt(0)}
                            size="lg"
                        />
                    </div>
                ))}
                {overflow > 0 && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--bg-light-color) text-xs font-medium text-(--text-color) ring-2 ring-(--surface-color)">
                        +{overflow}
                    </div>
                )}
            </div>
            <p className="text-sm text-(--text-gray-color)">
                {tChoice('team_avatar_stack.access', members.length)}
            </p>
        </div>
    );
}
