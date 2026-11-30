import { motion } from 'framer-motion';
import { useLaravelReactI18n } from 'laravel-react-i18n';
import { DragEvent, useRef, useState } from 'react';
import Icon from '@/Components/Atoms/Icon/Icon';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/focusRing';
import { EASE } from '@/utils/motion';

const ACCEPT = '.csv,.txt,.json,text/csv,application/json';

interface ImportDropzoneProps {
    onPick: (file: File) => void;
    /** Names the hidden file input. */
    label: string;
}

/**
 * A drop target that reacts to what you are doing with it: the two file
 * sheets lean in while you hover, the dashed border starts to march once a
 * file is over it, and the sheets meet in the middle when you let go.
 */
export default function ImportDropzone({ onPick, label }: ImportDropzoneProps) {
    const { t } = useLaravelReactI18n();
    const input = useRef<HTMLInputElement>(null);
    const [hover, setHover] = useState(false);
    const [dragging, setDragging] = useState(false);
    const lean = dragging ? 'catch' : hover ? 'lean' : 'rest';

    const onDrop = (event: DragEvent<HTMLButtonElement>) => {
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files[0];

        if (file) onPick(file);
    };

    return (
        <>
            <input
                ref={input}
                type="file"
                accept={ACCEPT}
                className="sr-only"
                tabIndex={-1}
                aria-label={label}
                onChange={(event) => {
                    const file = event.target.files?.[0];

                    if (file) onPick(file);
                    event.target.value = '';
                }}
            />
            <button
                type="button"
                onClick={() => input.current?.click()}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={cn(
                    'group relative flex min-h-60 w-full cursor-pointer flex-col items-center justify-center gap-5 overflow-hidden rounded-2xl px-6 py-10 text-center transition-colors duration-300',
                    FOCUS_RING,
                    dragging
                        ? 'bg-(--accent-color-opacity)'
                        : 'bg-(--bg-dark-color)/40 hover:bg-(--bg-light-color)/50',
                )}
            >
                <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 size-full"
                >
                    <motion.rect
                        x="1"
                        y="1"
                        style={{
                            width: 'calc(100% - 2px)',
                            height: 'calc(100% - 2px)',
                            rx: 16,
                        }}
                        fill="none"
                        strokeWidth="2"
                        strokeDasharray="7 7"
                        className={cn(
                            'transition-colors duration-300',
                            dragging || hover
                                ? 'stroke-(--accent-color)'
                                : 'stroke-(--border-color-strong)',
                        )}
                        animate={{ strokeDashoffset: dragging ? [0, -14] : 0 }}
                        transition={{
                            duration: 0.6,
                            ease: 'linear',
                            repeat: dragging ? Infinity : 0,
                        }}
                    />
                </svg>

                <motion.div
                    aria-hidden="true"
                    animate={lean}
                    className="relative h-20 w-28"
                >
                    <motion.span
                        variants={{
                            rest: { rotate: -9, x: -22, y: 4 },
                            lean: { rotate: -14, x: -28, y: -2 },
                            catch: { rotate: -3, x: -10, y: 8, scale: 0.96 },
                        }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute top-2 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-xl border border-(--border-color-strong) bg-(--bg-color) text-(--info-color) shadow-lg"
                    >
                        <Icon name="FileSpreadsheet" size={24} />
                    </motion.span>
                    <motion.span
                        variants={{
                            rest: { rotate: 8, x: 22, y: 6 },
                            lean: { rotate: 13, x: 28, y: 0 },
                            catch: { rotate: 3, x: 10, y: 10, scale: 0.96 },
                        }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute top-2 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-xl border border-(--border-color-strong) bg-(--bg-color) text-(--warning-color) shadow-lg"
                    >
                        <Icon name="FileBraces" size={24} />
                    </motion.span>
                    <motion.span
                        variants={{
                            rest: { y: 0 },
                            lean: { y: -4 },
                            catch: { y: -8, scale: 1.1 },
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 18,
                        }}
                        className="absolute bottom-0 left-1/2 flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-(--accent-color) text-white shadow-lg"
                    >
                        <Icon name="Upload" size={15} />
                    </motion.span>
                </motion.div>

                <span className="relative space-y-1">
                    <span className="block text-sm font-medium text-(--text-color)">
                        {dragging
                            ? t('import_dropzone.active')
                            : t('import_dropzone.title')}
                    </span>
                    <span className="block text-xs text-(--text-gray-color)">
                        {t('import_dropzone.hint')}
                    </span>
                </span>
            </button>
        </>
    );
}
