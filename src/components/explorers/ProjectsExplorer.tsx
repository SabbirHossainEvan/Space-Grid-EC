"use client";

import type { Locale } from "@/i18n/routing";
import { motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Lightbox, type LightboxImage } from "@/components/ui/Lightbox";
import { ProjectCard } from "@/components/cards";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

type FilterKey =
  | "filterAll"
  | "filterArchitecture"
  | "filterInteriorDesign"
  | "filterExteriorDesign"
  | "filterWebDevelopment"
  | "filterMobileApplications"
  | "filterSoftwareSolutions";

const filters: { key: FilterKey; category: ProjectCategory | "all" }[] = [
  { key: "filterAll", category: "all" },
  { key: "filterArchitecture", category: "architecture" },
  { key: "filterInteriorDesign", category: "interior-design" },
  { key: "filterExteriorDesign", category: "exterior-design" },
  { key: "filterWebDevelopment", category: "web-development" },
  { key: "filterMobileApplications", category: "mobile-applications" },
  { key: "filterSoftwareSolutions", category: "software-solutions" },
];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const t = useTranslations("ProjectsPage");
  const tCommon = useTranslations("Common");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = active === "all" || p.category === active;
      const matchQuery =
        q === "" ||
        p.title[locale].toLowerCase().includes(q) ||
        p.excerpt[locale].toLowerCase().includes(q) ||
        p.location[locale].toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [projects, active, query, locale]);

  // Build a flat lightbox image list from the filtered set's covers.
  const lightboxImages: LightboxImage[] = filtered.map((p) => ({
    src: p.cover,
    alt: p.title[locale],
  }));

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="scroll-area flex flex-wrap gap-2 lg:max-w-none lg:overflow-visible"
          style={{ maxHeight: "none" }}
          role="tablist"
          aria-label={tCommon("categories")}
        >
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
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden="true"
          />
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

      {/* Sample notice */}
      <p className="mt-6 rounded-md border border-[var(--color-brand-blue)]/30 bg-[rgba(91,155,213,0.08)] px-4 py-3 text-[0.82rem] text-[var(--color-ink-body)]">
        {t("sampleNotice")}
      </p>

      {/* Results count */}
      <p className="mt-4 text-[0.85rem] text-[var(--color-ink-muted)]">
        {t("resultsCount", { count: filtered.length })}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              onOpenImage={(src) => {
                const idx = lightboxImages.findIndex((img) => img.src === src);
                if (idx >= 0) setLightboxIndex(idx);
              }}
            />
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

      <Lightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
