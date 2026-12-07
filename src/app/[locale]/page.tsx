import { ArrowRight, Layers, Sparkles, Building2, Code2, Boxes } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServiceTicker } from "@/components/home/ServiceTicker";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Link } from "@/i18n/navigation";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { products } from "@/data/products";
import { insights } from "@/data/insights";
import { testimonials } from "@/data/testimonials";
import {
  InsightCard,
  ProductCard,
  ProjectCard,
  ServiceCard,
  StatBlock,
} from "@/components/cards";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("homeTitle"),
    description: t("homeDescription"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Home" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const archProjects = projects
    .filter((p) =>
      ["architecture", "interior-design", "exterior-design"].includes(
        p.category,
      ),
    )
    .slice(0, 3);
  const techProjects = projects
    .filter((p) =>
      ["web-development", "mobile-applications", "software-solutions"].includes(
        p.category,
      ),
    )
    .slice(0, 3);
  const featuredProducts = products.slice(0, 3);
  const featuredInsights = insights.slice(0, 3);

  const divisions = [
    {
      icon: Building2,
      title: t("divArchTitle"),
      body: t("divArchBody"),
      href: "/services/architecture",
    },
    {
      icon: Code2,
      title: t("divTechTitle"),
      body: t("divTechBody"),
      href: "/services/software-development",
    },
    {
      icon: Boxes,
      title: t("divProductsTitle"),
      body: t("divProductsBody"),
      href: "/products",
    },
  ];

  const pillars = [
    { icon: Sparkles, title: t("pillar1Title"), body: t("pillar1Body") },
    { icon: Layers, title: t("pillar2Title"), body: t("pillar2Body") },
    { icon: Building2, title: t("pillar3Title"), body: t("pillar3Body") },
  ];

  const whys = [
    { title: t("why1Title"), body: t("why1Body") },
    { title: t("why2Title"), body: t("why2Body") },
    { title: t("why3Title"), body: t("why3Body") },
    { title: t("why4Title"), body: t("why4Body") },
    { title: t("why5Title"), body: t("why5Body") },
    { title: t("why6Title"), body: t("why6Body") },
  ];

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label") },
    { value: t("stat2Value"), label: t("stat2Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
    { value: t("stat4Value"), label: t("stat4Label") },
  ];

  const processSteps = [
    { title: t("processStep1Title"), description: t("processStep1Body") },
    { title: t("processStep2Title"), description: t("processStep2Body") },
    { title: t("processStep3Title"), description: t("processStep3Body") },
    { title: t("processStep4Title"), description: t("processStep4Body") },
    { title: t("processStep5Title"), description: t("processStep5Body") },
  ];

  return (
    <>
      <Hero />

      {/* Scrolling service ticker — visual divider with the six services */}
      <ServiceTicker />

      {/* 2. Company introduction */}
      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">{t("introEyebrow")}</span>
            <SplitText
              text={t("introTitle")}
              as="h2"
              className="display-2 mt-3 text-balance"
            />
            <p className="lead mt-5 text-pretty">{t("introBody")}</p>
            <Link href="/about" className="link-arrow mt-6 inline-flex">
              {tCommon("learnMore")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="grid gap-4">
            {pillars.map((p) => (
              <Reveal key={p.title}>
                <div className="flex gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-[var(--color-brand-blue)]">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[1.05rem] font-bold text-[var(--color-ink)]">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
                      {p.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Business Divisions */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("divisionsEyebrow")}
            title={t("divisionsTitle")}
            subtitle={t("divisionsSubtitle")}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {divisions.map((d) => (
              <Reveal key={d.title}>
                <Link
                  href={d.href}
                  className="group block h-full rounded-lg border border-[var(--color-border)] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[var(--color-brand-blue)]/40 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--color-brand-navy)] text-white">
                    <d.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-[1.2rem] font-bold text-[var(--color-ink)]">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--color-ink-body)]">
                    {d.body}
                  </p>
                  <span className="link-arrow mt-5 inline-flex text-[0.85rem]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("servicesEyebrow")}
            title={t("servicesTitle")}
            subtitle={t("servicesSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Architectural Projects */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("archProjectsEyebrow")}
            title={t("archProjectsTitle")}
            subtitle={t("archProjectsSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {archProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/projects" className="btn btn-outline">
              {tCommon("exploreProjects")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Featured Technology Projects */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("techProjectsEyebrow")}
            title={t("techProjectsTitle")}
            subtitle={t("techProjectsSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Digital Products Showcase */}
      <section className="section section-surface bg-[var(--color-brand-surface)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("productsEyebrow")}
            title={t("productsTitle")}
            subtitle={t("productsSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/products" className="btn btn-outline">
              {tCommon("exploreProducts")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Why Choose SPACEGRID */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("whyEyebrow")}
            title={t("whyTitle")}
            subtitle={t("whySubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whys.map((w, i) => (
              <Reveal key={w.title}>
                <div className="h-full rounded-lg border border-[var(--color-border)] p-6">
                  <div className="text-[0.8rem] font-bold text-[var(--color-brand-blue)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 text-[1.1rem] font-bold text-[var(--color-ink)]">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
                    {w.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Working Process */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("processEyebrow")}
            title={t("processTitle")}
            subtitle={t("processSubtitle")}
          />
          <div className="mt-10">
            <ProcessSteps steps={processSteps} />
          </div>
        </div>
      </section>

      {/* 10. Statistics */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("statsEyebrow")}
            title={t("statsTitle")}
            subtitle={t("statsSubtitle")}
          />
          <div className="mt-10 grid grid-cols-2 gap-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-8 lg:grid-cols-4">
            {stats.map((s) => (
              <StatBlock key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
          <p className="mt-4 text-center text-[0.78rem] text-[var(--color-ink-muted)]">
            {t("statsFootnote")}
          </p>
        </div>
      </section>

      {/* 11. Testimonials */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("testimonialsEyebrow")}
            title={t("testimonialsTitle")}
            subtitle={t("testimonialsSubtitle")}
            align="center"
          />
          <div className="mt-10">
            <TestimonialsCarousel items={testimonials} />
          </div>
        </div>
      </section>

      {/* 12. Insights */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("insightsEyebrow")}
            title={t("insightsTitle")}
            subtitle={t("insightsSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInsights.map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 13. Project Inquiry CTA */}
      <InquiryCTA
        namespace="Home"
        titleKey="inquireTitle"
        bodyKey="inquireBody"
        buttonKey="inquireButton"
      />
    </>
  );
}
