"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

type SplitTextProps = {
  text: string;
  className?: string;
  /** Delay before the first word starts revealing. */
  delay?: number;
  /** Stagger between words. */
  stagger?: number;
  /** Trigger on scroll into view (default) or on mount. */
  whileInView?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/**
 * Splits a heading into words and reveals them one-by-one with a subtle
 * upward fade. Each word is wrapped so overflow is clipped during reveal.
 * Respects prefers-reduced-motion (renders plain text).
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  whileInView = true,
  as = "h2",
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const word: Variants = {
    hidden: { opacity: 0, y: "0.5em" },
    visible: {
      opacity: 1,
      y: "0em",
      transition: { duration: 0.6, ease: EASE_OUT },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      {...(whileInView
        ? { whileInView: "visible", viewport: { once: true, margin: "-60px" } }
        : { animate: "visible" })}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span variants={word} className="inline-block">
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
