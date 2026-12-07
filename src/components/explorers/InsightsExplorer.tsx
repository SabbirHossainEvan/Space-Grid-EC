"use client";

import type { Locale } from "@/i18n/routing";
import { motion } from "framer-motion";
import { Clock, Search, Star } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { InsightCard } from "@/components/cards";
import { Badge } from "@/components/ui/Badge";
import type { Insight, InsightCategory } from "@/types";
import { cn } from "@/lib/utils";

type FilterKey =
  | "filterAll"
  | "filterArchitecture"
  | "filterInteriorDesign"
  | "filterExteriorDesign"
  | "filterTechnology"
  | "filterSoftwareDevelopment"
  | "filterDesignInspiration"
  | "filterCompanyNews";

const filters: { key: FilterKey; category: InsightCategory | "all" }[] = [
  { key: "filterAll", category: "all" },
  { key: "filterArchitecture", category: "architecture" },
  { key: "filterInteriorDesign", category: "interior-design" },
  { key: "filterExteriorDesign", category: "exterior-design" },
  { key: "filterTechnology", category: "technology" },
  { key: "filterSoftwareDevelopment", category: "software-development" },
  { key: "filterDesignInspiration", category: "design-inspiration" },
  { key: "filterCompanyNews", category: "company-news" },
];

export function InsightsExplorer({
  articles,
  featured,
}: {
  articles: Insight[];
  featured: Insight;
}) {
  const t = useTranslations("InsightsPage");
  const tCommon = useTranslations("Common");
  const locale = useLocale() as Locale;
  const [active, setActive] = useState<InsightCategory | "all">("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchCat = active === "all" || a.category === active;
      const matchQuery =
        q === "" ||
        a.title[locale].toLowerCase().includes(q) ||
        a.excerpt[locale].toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articles, active, query, locale]);

  return (
    <div>
      {/* Featured */}
      <RevealFeatured insight={featured} label={t("featuredLabel")} readingLabel={tCommon("minRead")} />

      {/* Controls */}
      <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={tCommon("categories")}>
          {filters.map((f) => {
            const isActive = active === f.category;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(f.category)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-[0.85rem] font-semibold transition-colors",
                  isActive
                    ? "border-[var(--color-brand-navy)] bg-[var(--color-brand-navy)] text-white"
                    : "border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-brand-blue)]",
                )}
              >
                {t(f.key)}
              </button>
            );
          })}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tCommon("searchPlaceholder")}
            aria-label={tCommon("search")}
            className="field pl-9"
          />
        </div>
      </div>

      <p className="mt-6 rounded-md border border-[var(--color-brand-blue)]/30 bg-[rgba(91,155,213,0.08)] px-4 py-3 text-[0.82rem] text-[var(--color-ink-body)]">
        {t("sampleNotice")}
      </p>

      <p className="mt-4 text-[0.85rem] text-[var(--color-ink-muted)]">
        {t("resultsCount", { count: list.length })}
      </p>

      {list.length > 0 ? (
        <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <InsightCard key={a.slug} insight={a} />
          ))}
        </motion.div>
      ) : (
        <div className="mt-12 rounded-lg border border-dashed border-[var(--color-border)] p-10 text-center">
          <p className="text-[1rem] font-semibold text-[var(--color-ink)]">
            {tCommon("noResults")}
          </p>
          <p className="mt-1 text-[0.9rem] text-[var(--color-ink-muted)]">
            {tCommon("noResultsHint")}
          </p>
        </div>
      )}
    </div>
  );
}

function RevealFeatured({
  insight,
  label,
  readingLabel,
}: {
  insight: Insight;
  label: string;
  readingLabel: string;
}) {
  const tCommon = useTranslations("Common");
  const locale = useLocale() as Locale;

  return (
    <Link
      href={`/insights/${insight.slug}`}
      className="group grid overflow-hidden rounded-lg border border-[var(--color-border)] bg-white lg:grid-cols-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-brand-surface)] lg:aspect-auto">
        <Image
          src={insight.cover}
          alt={insight.title[locale]}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <div className="flex items-center gap-2 text-[0.78rem]">
          <Star className="h-4 w-4 text-[var(--color-brand-blue)]" aria-hidden="true" />
          <span className="font-bold uppercase tracking-wide text-[var(--color-brand-blue)]">
            {label}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--color-ink-muted)]">{insight.category}</span>
        </div>
        <h2 className="display-3 mt-3 text-balance">
          {insight.title[locale]}
        </h2>
        <p className="lead mt-4 text-pretty">{insight.excerpt[locale]}</p>
        <div className="mt-5 flex items-center gap-3 text-[0.82rem] text-[var(--color-ink-muted)]">
          <span>{insight.author[locale]}</span>
          <span aria-hidden="true">·</span>
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {insight.readingTime} {readingLabel}
          </span>
        </div>
        <span className="link-arrow mt-6 inline-flex text-[0.9rem]">
          {tCommon("readArticle")}
        </span>
        <div className="mt-4">
          <Badge variant="sample">{tCommon("sampleArticle")}</Badge>
        </div>
      </div>
    </Link>
  );
}
