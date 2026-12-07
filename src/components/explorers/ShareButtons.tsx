"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

export function ShareButtons({ url }: { url: string }) {
  const t = useTranslations("InsightDetail");
  const tCommon = useTranslations("Common");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked; fall back to a prompt.
      window.prompt(t("copyLink"), url);
    }
  };

  const share = async () => {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ url });
      } catch {
        // User cancelled — no-op.
      }
    } else {
      copy();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[0.85rem] font-semibold text-[var(--color-ink-muted)]">
        {tCommon("share")}:
      </span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-[0.82rem] font-semibold text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" />
        )}
        {copied ? t("linkCopied") : t("copyLink")}
      </button>
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-[0.82rem] font-semibold text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
        {t("shareArticle")}
      </button>
    </div>
  );
}
