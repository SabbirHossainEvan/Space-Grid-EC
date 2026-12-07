"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TooltipButtonProps = {
  label: string;
  icon?: ReactNode;
  tooltip: string;
  className?: string;
};

/**
 * A visibly-disabled button with a tooltip explaining why it is disabled.
 * Used for actions that depend on a launch (e.g. product demos / docs).
 */
export function TooltipButton({
  label,
  icon,
  tooltip,
  className,
}: TooltipButtonProps) {
  const [show, setShow] = useState(false);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={tooltip}
        className={cn(
          "btn btn-outline cursor-not-allowed opacity-60",
          className,
        )}
      >
        {icon}
        {label}
      </button>
      {show ? (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-md bg-[var(--color-brand-navy)] px-3 py-2 text-center text-[0.78rem] leading-snug text-white shadow-lg"
        >
          {tooltip}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[var(--color-brand-navy)]"
          />
        </span>
      ) : null}
    </span>
  );
}
