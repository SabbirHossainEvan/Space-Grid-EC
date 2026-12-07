"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

/**
 * A thin progress bar fixed to the top of the viewport that fills as the
 * user scrolls down the page. Brand-blue. Hidden when reduced-motion is on.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[var(--color-brand-blue)] via-[var(--color-brand-blue-bright)] to-[var(--color-brand-blue-light)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
