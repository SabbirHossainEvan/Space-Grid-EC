import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "sample" | "live" | "soon" | "dev" | "dark" | "neutral";

type BadgeProps = {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
  /** Optional icon node rendered before the label. */
  icon?: ReactNode;
};

const variantClass: Record<BadgeVariant, string> = {
  sample: "badge-sample",
  live: "badge-live",
  soon: "badge-soon",
  dev: "badge-dev",
  dark: "badge-dark",
  neutral:
    "bg-slate-100 text-slate-600 border border-slate-200 rounded-full text-[0.72rem] font-semibold uppercase tracking-wide px-2.5 py-1 inline-flex items-center gap-1.5",
};

export function Badge({
  variant = "neutral",
  children,
  className,
  icon,
}: BadgeProps) {
  return (
    <span className={cn(variantClass[variant], "badge", className)}>
      {icon}
      {children}
    </span>
  );
}
