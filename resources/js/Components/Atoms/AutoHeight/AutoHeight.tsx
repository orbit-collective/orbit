import { motion } from 'framer-motion';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { DURATION, EASE } from '@/utils/motion';

const PADDING = 8;

interface AutoHeightProps {
    children: ReactNode;
    className?: string;
}

/**
 * Grows and shrinks to whatever its content measures, so swapping one step of
 * a flow for a taller or shorter one moves the page smoothly instead of
 * jumping. Without ResizeObserver (old browsers, tests) it is simply `auto`.
 * A little padding keeps focus rings from being clipped while it clips.
 */
export default function AutoHeight({ children, className }: AutoHeightProps) {
    const inner = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<number | 'auto'>('auto');

    useEffect(() => {
        const node = inner.current;

        if (!node || typeof ResizeObserver === 'undefined') return;

        // The wrapper's own padding (4px a side) sits inside its border box.
        const observer = new ResizeObserver(([entry]) =>
            setHeight(
                (entry.borderBoxSize?.[0]?.blockSize ?? node.offsetHeight) +
                    PADDING,
            ),
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <motion.div
            initial={false}
            animate={{ height }}
            transition={{ duration: DURATION.base, ease: EASE }}
            className="-m-1 overflow-hidden p-1"
        >
            <div ref={inner} className={className}>
                {children}
            </div>
        </motion.div>
    );
}
