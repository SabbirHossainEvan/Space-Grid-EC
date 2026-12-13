"use client";

import { Marquee } from "@/components/ui/Marquee";
import { useTranslations } from "next-intl";
import { services } from "@/data/services";

/**
 * A scrolling ticker of all six SPACEGRID service names, separated by a
 * small cube glyph that echoes the logo's geometric mark. Used as a visual
 * divider between home sections. Dark navy band.
 */
export function ServiceTicker() {
  const t = useTranslations("ServicesNav");

  const items = services.map((s) => t(s.slug));

  return (
    <section
      className="section-dark relative overflow-hidden border-y border-white/10 bg-[var(--color-brand-navy-deep)] py-5"
      aria-label="Services overview"
    >
      <Marquee speed={32}>
        {items.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="flex items-center gap-6 whitespace-nowrap text-[1.05rem] font-semibold tracking-wide text-white/80"
          >
            <span>{label}</span>
            {/* Cube glyph separator (echoes the logo mark) */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="text-[var(--color-brand-blue-bright)]"
            >
              <path
                d="M7 1 L13 4 L13 10 L7 13 L1 10 L1 4 Z"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="none"
              />
              <path
                d="M7 1 L7 7 L13 4 M7 7 L1 4 M7 7 L7 13"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="none"
              />
            </svg>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
