"use client";

import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds per loop. Lower = faster. */
  speed?: number;
  /** Reverse direction. */
  reverse?: boolean;
  className?: string;
};

/**
 * Infinite horizontal marquee. Renders the children twice side by side and
 * translates the track by -50% on a loop, producing a seamless scroll.
 * Respects prefers-reduced-motion (renders a static row).
 */
export function Marquee({
  children,
  speed = 28,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="flex gap-8 px-4">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`group relative flex overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        className="flex shrink-0 items-center gap-8 pr-8"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
      </div>
      <div
        className="flex shrink-0 items-center gap-8 pr-8"
        aria-hidden="true"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
      </div>
    </div>
  );
}
