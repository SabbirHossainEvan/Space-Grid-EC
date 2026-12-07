import Image from "next/image";
import { Check, Monitor, Smartphone, Tablet, ExternalLink, BookOpen } from "lucide-react";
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
import { TooltipButton } from "@/components/ui/TooltipButton";
import { ProductCard } from "@/components/cards";
import { getProductBySlug, getProductSlugs, getRelatedProducts } from "@/data/products";

export async function generateStaticParams() {
  const slugs = getProductSlugs();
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
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | SpaceGridEC`,
    description: product.shortDescription[locale],
  };
}

const statusVariant = {
  live: "live",
  "coming-soon": "soon",
  "in-development": "dev",
} as const;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "ProductDetail" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tStatus = await getTranslations({ locale, namespace: "Status" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  const related = getRelatedProducts(slug, 2);

  return (
    <>
      <PageHero
        eyebrow={tStatus(product.status)}
        title={product.name}
        subtitle={product.tagline[locale]}
        crumbs={[
          { label: tNav("products"), href: "/products" },
          { label: product.name },
        ]}
      />

      {/* Cover + intro */}
      <section className="bg-white pt-10">
        <div className="container-page">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-[var(--color-border)]" style={{ backgroundColor: product.logoColor }}>
              <Image
                src={product.cover}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 84rem"
                className="object-cover opacity-90 mix-blend-luminosity"
              />
              <div className="absolute left-4 top-4">
                <Badge variant={statusVariant[product.status]}>
                  {tStatus(product.status)}
                </Badge>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">{tCommon("overview")}</span>
            <h2 className="display-2 mt-3 text-balance">{product.name}</h2>
            <p className="lead mt-5 text-pretty">{product.intro[locale]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-6">
              <h3 className="text-[0.85rem] font-bold uppercase tracking-wide text-[var(--color-brand-blue)]">
                {tStatus(product.status)}
              </h3>
              <p className="mt-2 text-[1.5rem] font-extrabold text-[var(--color-brand-navy)]">
                {product.name}
              </p>
              <p className="mt-1 text-[0.9rem] text-[var(--color-ink-body)]">
                {product.tagline[locale]}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {product.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white px-2.5 py-1 text-[0.72rem] font-medium text-[var(--color-brand-navy)] border border-[var(--color-border)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading eyebrow={t("featuresEyebrow")} title={tCommon("features")} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {product.features.map((f, i) => (
              <Reveal key={i}>
                <div className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-white p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-blue)] text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-[var(--color-ink)]">
                    {f[locale]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow={t("benefitsEyebrow")} title={tCommon("benefits")} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {product.benefits.map((b, i) => (
              <Reveal key={i}>
                <div className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-navy)] text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-[var(--color-ink)]">
                    {b[locale]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack + platforms */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <Reveal>
            <h2 className="text-[1.3rem] font-bold">{tCommon("techStack")}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-[0.85rem] font-medium text-[var(--color-brand-navy)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[1.3rem] font-bold">{tCommon("platforms")}</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {product.platforms.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-[0.95rem] text-[var(--color-ink)]"
                >
                  <Monitor className="h-4 w-4 text-[var(--color-brand-blue)]" aria-hidden="true" />
                  {p[locale]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Demo & docs */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow={t("demoEyebrow")} title={t("demoEyebrow")} />
          <div className="mt-8 flex flex-wrap gap-3">
            <TooltipButton
              label={tCommon("demo")}
              icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
              tooltip={tCommon("demoNotice")}
            />
            <TooltipButton
              label={tCommon("documentation")}
              icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
              tooltip={tCommon("docNotice")}
            />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="section section-tint bg-[var(--color-brand-tint)]">
          <div className="container-page">
            <SectionHeading
              eyebrow={tCommon("relatedProducts")}
              title={tCommon("relatedProducts")}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <InquiryCTA titleKey="inquireCtaTitle" bodyKey="inquireCtaBody" buttonKey="inquireCtaButton" />
    </>
  );
}
