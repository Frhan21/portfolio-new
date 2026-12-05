'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useRef, type ReactNode } from 'react';

/**
 * Scroll-linked drift: the element glides at its own speed while the page
 * scrolls, adding depth between sections. Disabled under reduced motion.
 */
export function Parallax({
  children,
  distance = 48,
  className,
}: {
  children: ReactNode;
  /** Peak travel in px; the element moves +distance -> -distance through the viewport. */
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/** Depth layer for hero floats: deeper chips drift further as the hero scrolls away. */
export function ChipParallax({
  progress,
  depth,
  children,
  className = 'absolute inset-0 pointer-events-none',
}: {
  progress: MotionValue<number>;
  depth: number;
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const y = useTransform(progress, [0, 1], [0, depth]);

  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div style={{ y }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}
