"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ProductCard } from "@/components/cards";
import type { Product, ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

type FilterKey =
  | "filterAll"
  | "filterSaaS"
  | "filterWebApps"
  | "filterMobileApps"
  | "filterBusinessSoftware"
  | "filterProductivityTools"
  | "filterCustomSolutions";

const filters: { key: FilterKey; category: ProductCategory | "all" }[] = [
  { key: "filterAll", category: "all" },
  { key: "filterSaaS", category: "saas" },
  { key: "filterWebApps", category: "web-apps" },
  { key: "filterMobileApps", category: "mobile-apps" },
  { key: "filterBusinessSoftware", category: "business-software" },
  { key: "filterProductivityTools", category: "productivity-tools" },
  { key: "filterCustomSolutions", category: "custom-solutions" },
];

export function ProductsExplorer({ products }: { products: Product[] }) {
  const t = useTranslations("ProductsPage");
  const tCommon = useTranslations("Common");
  const [active, setActive] = useState<ProductCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = active === "all" || p.category === active;
      const matchQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.en.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, active, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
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

      <p className="mt-6 rounded-md border border-[var(--color-brand-blue)]/30 bg-[rgba(91,155,213,0.08)] px-4 py-3 text-[0.82rem] text-[var(--color-ink-body)]">
        {t("sampleNotice")}
      </p>

      <p className="mt-4 text-[0.85rem] text-[var(--color-ink-muted)]">
        {t("resultsCount", { count: filtered.length })}
      </p>

      {filtered.length > 0 ? (
        <motion.div
          layout
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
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
