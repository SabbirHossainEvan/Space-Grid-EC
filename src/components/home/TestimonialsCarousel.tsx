"use client";

import type { Locale } from "@/i18n/routing";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { Testimonial } from "@/types";

export function TestimonialsCarousel({
  items,
}: {
  items: Testimonial[];
}) {
  const t = useTranslations("Common");
  const tHome = useTranslations("Home");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  if (items.length === 0) return null;
  const current = items[i];
  const go = (delta: number) =>
    setI((prev) => (prev + delta + items.length) % items.length);

  return (
    <div className="mx-auto max-w-3xl text-center">
      <Quote
        className="mx-auto h-10 w-10 text-[var(--color-brand-blue)]"
        aria-hidden="true"
      />
      <div className="relative mt-6 min-h-[12rem] sm:min-h-[10rem]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current.id}
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="text-pretty"
          >
            <p className="text-[1.15rem] leading-relaxed text-[var(--color-ink)] sm:text-[1.3rem]">
              “{current.quote[locale]}”
            </p>
            <footer className="mt-5">
              <div className="text-[0.95rem] font-bold text-[var(--color-brand-navy)]">
                {current.name[locale]}
              </div>
              <div className="text-[0.85rem] text-[var(--color-ink-muted)]">
                {current.role[locale]}
              </div>
              <div className="mt-3 flex justify-center">
                <Badge variant="sample">{t("sampleTestimonial")}</Badge>
              </div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label={t("previous")}
          onClick={() => go(-1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-tint)]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1.5" role="tablist" aria-label={tHome("testimonialsTitle")}>
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={`${idx + 1}`}
              onClick={() => setI(idx)}
              className={
                idx === i
                  ? "h-2 w-6 rounded-full bg-[var(--color-brand-navy)]"
                  : "h-2 w-2 rounded-full bg-[var(--color-brand-border)] hover:bg-[var(--color-brand-blue)]"
              }
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={t("next")}
          onClick={() => go(1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-tint)]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
