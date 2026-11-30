import { motion } from 'framer-motion';
import Icon from '@/Components/Atoms/Icon/Icon';
import { DownloadStatus } from '@/hooks/useExportDownload';
import { EASE } from '@/utils/motion';

interface ArchiveStackProps {
    status: DownloadStatus;
}

/** Where each sheet rests, and where it fans out to when the stack is hovered. */
const SHEETS = [
    { rest: { rotate: -5, x: -6, y: 3 }, fan: { rotate: -15, x: -20, y: 5 } },
    { rest: { rotate: 4, x: 5, y: 1 }, fan: { rotate: 13, x: 19, y: 3 } },
    { rest: { rotate: 0, x: 0, y: 0 }, fan: { rotate: 0, x: 0, y: -5 } },
] as const;

/**
 * Three sheets of paper that fan out when you reach for the archive and
 * shuffle while it is being prepared. Purely decorative.
 */
export default function ArchiveStack({ status }: ArchiveStackProps) {
    const busy = status === 'loading';

    return (
        <motion.div
            aria-hidden="true"
            initial="rest"
            whileHover="fan"
            animate={busy ? 'busy' : 'rest'}
            className="relative size-16 shrink-0"
        >
            {SHEETS.map((sheet, index) => (
                <motion.div
                    key={index}
                    variants={{
                        rest: {
                            ...sheet.rest,
                            transition: { duration: 0.4, ease: EASE },
                        },
                        fan: {
                            ...sheet.fan,
                            transition: { duration: 0.4, ease: EASE },
                        },
                        busy: {
                            y: [sheet.rest.y, sheet.rest.y - 5, sheet.rest.y],
                            rotate: sheet.rest.rotate,
                            x: sheet.rest.x,
                            transition: {
                                duration: 0.9,
                                repeat: Infinity,
                                delay: index * 0.12,
                                ease: 'easeInOut',
                            },
                        },
                    }}
                    className="absolute inset-x-2 inset-y-0.5 flex flex-col gap-1.5 rounded-lg border border-(--border-color-strong) bg-(--bg-color) p-2 shadow-lg"
                    style={{ zIndex: index }}
                >
                    {index === 2 ? (
                        <Icon
                            name="FileBraces"
                            size={18}
                            className="m-auto text-(--accent-color)"
                        />
                    ) : (
                        <>
                            <span className="h-1 w-3/4 rounded-full bg-(--bg-light-color-hover)" />
                            <span className="h-1 w-1/2 rounded-full bg-(--bg-light-color)" />
                            <span className="h-1 w-2/3 rounded-full bg-(--bg-light-color)" />
                        </>
                    )}
                </motion.div>
            ))}
        </motion.div>
    );
}
