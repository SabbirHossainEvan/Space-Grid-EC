"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { useEffect, useRef } from "react";

type AnimatedCounterProps = {
  /** Target numeric value to count up to. */
  value: number;
  /** Optional suffix (e.g. "+", "%"). */
  suffix?: string;
  /** Optional prefix (e.g. "$"). */
  prefix?: string;
  /** Duration of the count in seconds. */
  duration?: number;
  className?: string;
};

/**
 * Counts up from 0 to `value` when scrolled into view.
 * Renders a plain number (no decimals) with optional prefix/suffix.
 * Respects prefers-reduced-motion (snaps to final value instantly).
 */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 1.6,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    `${prefix}${Math.round(v).toLocaleString()}${suffix}`,
  );
  const springed = useSpring(rounded, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce, count]);

  return <motion.span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>{springed}</motion.span>;
}
