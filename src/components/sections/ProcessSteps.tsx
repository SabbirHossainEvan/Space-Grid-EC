"use client";

import { EASE_OUT } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

export type ProcessStep = {
  title: string;
  description: string;
};

export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, i) => (
        <motion.li
          key={`${baseId}-${i}`}
          initial={reduce ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.5,
            ease: EASE_OUT,
            delay: i * 0.08,
          }}
          className="relative rounded-lg border border-[var(--color-border)] bg-white p-5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand-navy)] text-[0.95rem] font-bold text-white">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-4 text-[1.05rem] font-bold text-[var(--color-ink)]">
            {step.title}
          </h3>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--color-ink-body)]">
            {step.description}
          </p>
          {i < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute right-3 top-7 hidden h-px w-8 bg-[var(--color-brand-border)] lg:block"
            />
          ) : null}
        </motion.li>
      ))}
    </ol>
  );
}
