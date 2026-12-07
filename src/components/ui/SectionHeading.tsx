import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  /** Heading level for semantic correctness (defaults to h2). */
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
      aria-description={undefined}
    >
      {eyebrow ? (
        <span className="eyebrow">{eyebrow}</span>
      ) : null}
      <Heading
        className={cn(
          "display-3 text-balance",
          dark && "text-white",
        )}
      >
        {title}
      </Heading>
      {subtitle ? (
        <p
          className={cn(
            "lead text-pretty",
            dark && "text-[var(--color-ink-inverse-muted)]",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
