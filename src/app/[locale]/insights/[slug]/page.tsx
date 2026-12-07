import Image from "next/image";
import { Clock, Calendar } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { InsightCard } from "@/components/cards";
import { ShareButtons } from "@/components/explorers/ShareButtons";
import { Link } from "@/i18n/navigation";
import {
  getInsightBySlug,
  getInsightSlugs,
  getRelatedInsights,
} from "@/data/insights";

export async function generateStaticParams() {
  const slugs = getInsightSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const insight = getInsightBySlug(slug);
  if (!insight) return {};
  return {
    title: `${insight.title[locale]} | SpaceGridEC`,
    description: insight.excerpt[locale],
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const insight = getInsightBySlug(slug);
  if (!insight) notFound();

  const t = await getTranslations({ locale, namespace: "InsightDetail" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  const related = getRelatedInsights(slug, 2);
  const dateLabel = new Date(insight.date).toLocaleDateString(
    locale === "bn" ? "bn-BD" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );
  const shareUrl = `https://spacegrid.example/${locale}/insights/${insight.slug}`;

  // Body is split into paragraphs by double newline.
  const paragraphs = insight.body[locale].split("\n\n");

  return (
    <>
      <PageHero
        eyebrow={insight.category}
        title={insight.title[locale]}
        subtitle={insight.excerpt[locale]}
        crumbs={[
          { label: tNav("insights"), href: "/insights" },
          { label: insight.title[locale] },
        ]}
      />

      <article className="bg-white">
        {/* Cover */}
        <div className="pt-10">
          <div className="container-page">
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-surface)]">
                <Image
                  src={insight.cover}
                  alt={insight.title[locale]}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 84rem"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Meta */}
        <div className="container-page mt-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.85rem] text-[var(--color-ink-muted)]">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {t("publishedOn")} {dateLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {t("readingTime", { minutes: insight.readingTime })}
            </span>
            <span>{insight.author[locale]}</span>
            <Badge variant="sample">{t("sampleBadge")}</Badge>
          </div>
        </div>

        {/* Body */}
        <div className="container-page py-10">
          <div className="mx-auto max-w-3xl">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-[1.15rem] leading-relaxed text-[var(--color-ink)] first-letter:text-[3.2rem] first-letter:font-extrabold first-letter:text-[var(--color-brand-navy)] first-letter:mr-2 first-letter:float-left first-letter:leading-none"
                    : "mt-6 text-[1.02rem] leading-relaxed text-[var(--color-ink-body)]"
                }
              >
                {p}
              </p>
            ))}

            {/* Tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {insight.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--color-brand-tint)] px-3 py-1 text-[0.78rem] font-medium text-[var(--color-brand-navy)]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--color-border)] pt-6">
              <ShareButtons url={shareUrl} />
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 ? (
        <section className="section section-tint bg-[var(--color-brand-tint)]">
          <div className="container-page">
            <SectionHeading
              eyebrow={t("relatedEyebrow")}
              title={t("relatedEyebrow")}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {related.map((i) => (
                <InsightCard key={i.slug} insight={i} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/insights" className="btn btn-outline">
                {t("ctaButton")}
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <InquiryCTA titleKey="inquireCtaTitle" bodyKey="inquireCtaBody" />
    </>
  );
}
