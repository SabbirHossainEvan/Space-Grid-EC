import { ArrowRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ProjectCard } from "@/components/cards";
import { Link } from "@/i18n/navigation";
import { getServiceBySlug, getServiceSlugs } from "@/data/services";
import { getRelatedProjects } from "@/data/projects";

export async function generateStaticParams() {
  const slugs = getServiceSlugs();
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
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const tServices = await getTranslations({ locale, namespace: "ServicesNav" });
  const title = `${tServices(service.slug)} | SpaceGridEC`;
  return {
    title,
    description: service.shortDescription[locale],
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const tServices = await getTranslations({ locale, namespace: "ServicesNav" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tDetail = await getTranslations({ locale, namespace: "ServiceDetail" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const related = getRelatedProjects(slug, service.slug, 2);

  const faqItems = service.faqs.map((f, i) => ({
    id: `faq-${i}`,
    question: f.question[locale],
    answer: f.answer[locale],
  }));

  const offerings = service.offerings.map((o) => ({
    title: o.title[locale],
    description: o.description[locale],
  }));

  return (
    <>
      <PageHero
        eyebrow={tServices(service.slug)}
        title={service.heroTitle[locale]}
        subtitle={service.heroSubtitle[locale]}
        crumbs={[
          { label: tNav("services"), href: "/services" },
          { label: tServices(service.slug) },
        ]}
      />

      {/* Overview */}
      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">{tDetail("overviewEyebrow")}</span>
            <h2 className="display-2 mt-3 text-balance">
              {service.heroTitle[locale]}
            </h2>
            <p className="lead mt-5 text-pretty">{service.overview[locale]}</p>
            <Link href="/contact" className="btn btn-primary mt-8">
              {tDetail("ctaButton")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--color-brand-navy)] text-white">
                <Icon name={service.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-[1.2rem] font-bold">
                {tServices(service.slug)}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
                {service.shortDescription[locale]}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {offerings.slice(0, 4).map((o) => (
                  <span
                    key={o.title}
                    className="rounded-full bg-white px-2.5 py-1 text-[0.72rem] font-medium text-[var(--color-brand-navy)] border border-[var(--color-border)]"
                  >
                    {o.title}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main offerings */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={tDetail("offeringsEyebrow")}
            title={tServices(service.slug)}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o, i) => (
              <Reveal key={o.title}>
                <div className="h-full rounded-lg border border-[var(--color-border)] bg-white p-6">
                  <div className="text-[0.8rem] font-bold text-[var(--color-brand-blue)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 text-[1.1rem] font-bold">{o.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
                    {o.description}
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
          <SectionHeading
            eyebrow={tDetail("benefitsEyebrow")}
            title={tCommon("benefits")}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.benefits.map((b, i) => (
              <Reveal key={i}>
                <div className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-blue)] text-white">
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

      {/* Process */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={tDetail("processEyebrow")}
            title={tCommon("process")}
          />
          <div className="mt-10">
            <ProcessSteps
              steps={service.process.map((s) => ({
                title: s.title[locale],
                description: s.description[locale],
              }))}
            />
          </div>
        </div>
      </section>

      {/* Related projects */}
      {related.length > 0 ? (
        <section className="section bg-white">
          <div className="container-page">
            <SectionHeading
              eyebrow={tDetail("relatedEyebrow")}
              title={tCommon("relatedProjects")}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={tDetail("faqEyebrow")}
            title={tCommon("faq")}
          />
          <div className="mt-8 max-w-3xl">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      <InquiryCTA
        titleKey="ctaTitle"
        bodyKey="ctaBody"
        buttonKey="ctaButton"
      />
    </>
  );
}
