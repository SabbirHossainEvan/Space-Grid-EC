"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Animated geometric shapes for the hero / dark sections.
 * Echoes the logo's isometric-cube / snowflake mark: floating wireframe
 * cubes and small squares drifting slowly. Purely decorative.
 */
export function FloatingShapes() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Large wireframe cube, top-right */}
      <motion.div
        className="absolute -right-16 top-16 opacity-[0.12]"
        initial={{ rotate: 0, y: 0 }}
        animate={{ rotate: 360, y: [0, -24, 0] }}
        transition={{
          rotate: { duration: 60, repeat: Infinity, ease: "linear" },
          y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <Cube size={220} />
      </motion.div>

      {/* Medium cube, mid-left */}
      <motion.div
        className="absolute left-[6%] top-[42%] opacity-[0.10]"
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <Cube size={140} />
      </motion.div>

      {/* Small accent square, drifting */}
      <motion.div
        className="absolute right-[28%] top-[62%]"
        animate={{ y: [0, -18, 0], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-3 w-3 rounded-[2px] bg-[var(--color-brand-blue-bright)]" />
      </motion.div>

      {/* Tiny square, fast drift */}
      <motion.div
        className="absolute left-[34%] top-[24%]"
        animate={{ y: [0, 14, 0], x: [0, 8, 0], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="h-2 w-2 rounded-[2px] bg-[var(--color-brand-blue-light)]" />
      </motion.div>

      {/* V-shape arrow accent (echoes the logo's V arrow) */}
      <motion.div
        className="absolute right-[16%] top-[28%]"
        animate={{ opacity: [0.15, 0.4, 0.15], y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M3 7 L11 17 L19 7"
            stroke="var(--color-brand-blue-bright)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Soft glow blob */}
      <motion.div
        className="absolute left-[40%] top-[55%] h-72 w-72 rounded-full blur-[100px]"
        style={{ background: "radial-gradient(circle, rgba(91,155,213,0.25), transparent 70%)" }}
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.12, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/** A small isometric wireframe cube drawn with SVG, matching the logo motif. */
function Cube({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="var(--color-brand-blue-bright)"
      strokeWidth="1.5"
    >
      {/* Outer hexagon silhouette (isometric cube projection) */}
      <path d="M50 4 L92 27 L92 73 L50 96 L8 73 L8 27 Z" />
      {/* Top face */}
      <path d="M50 4 L50 48 L92 27 L50 4" />
      {/* Left face */}
      <path d="M50 4 L50 48 L8 27 L50 4" />
      {/* Bottom face */}
      <path d="M50 96 L50 48 L92 73 L50 96" />
      <path d="M50 96 L50 48 L8 73 L50 96" />
    </svg>
  );
}
