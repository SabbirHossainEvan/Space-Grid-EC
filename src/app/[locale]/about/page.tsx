import { ArrowRight, Compass, Layers, ShieldCheck, Users, Sparkles, Globe } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { team } from "@/data/team";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const values = [
    { icon: ShieldCheck, title: t("value1Title"), body: t("value1Body") },
    { icon: Layers, title: t("value2Title"), body: t("value2Body") },
    { icon: Users, title: t("value3Title"), body: t("value3Body") },
    { icon: Globe, title: t("value4Title"), body: t("value4Body") },
    { icon: Compass, title: t("value5Title"), body: t("value5Body") },
    { icon: Sparkles, title: t("value6Title"), body: t("value6Body") },
  ];

  const expertise = [
    { title: t("expertise1Title"), body: t("expertise1Body") },
    { title: t("expertise2Title"), body: t("expertise2Body") },
    { title: t("expertise3Title"), body: t("expertise3Body") },
    { title: t("expertise4Title"), body: t("expertise4Body") },
    { title: t("expertise5Title"), body: t("expertise5Body") },
    { title: t("expertise6Title"), body: t("expertise6Body") },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("lead")}
        crumbs={[{ label: t("eyebrow") }]}
      />

      {/* Company overview */}
      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">{t("eyebrow")}</span>
            <h2 className="display-2 mt-3 text-balance">{t("title")}</h2>
            <p className="lead mt-5 text-pretty">{t("lead")}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4">
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-6">
                <h3 className="text-[1.05rem] font-bold text-[var(--color-brand-navy)]">
                  {t("storyTitle")}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--color-ink-body)]">
                  {t("storyBody")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision + Mission */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-lg border border-[var(--color-border)] bg-white p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-brand-navy)] text-white">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-[1.4rem] font-bold">{t("visionTitle")}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--color-ink-body)]">
                {t("visionBody")}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-lg border border-[var(--color-border)] bg-white p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-brand-blue)] text-white">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-[1.4rem] font-bold">{t("missionTitle")}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--color-ink-body)]">
                {t("missionBody")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("valuesEyebrow")}
            title={t("valuesTitle")}
            subtitle={t("valuesSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <Reveal key={v.title}>
                <div className="h-full rounded-lg border border-[var(--color-border)] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-brand-tint)] text-[var(--color-brand-blue)]">
                    <v.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[1.1rem] font-bold">{v.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("expertiseEyebrow")}
            title={t("expertiseTitle")}
            subtitle={t("expertiseSubtitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((e, i) => (
              <Reveal key={e.title}>
                <div className="h-full rounded-lg border border-[var(--color-border)] bg-white p-6">
                  <div className="text-[0.8rem] font-bold text-[var(--color-brand-blue)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 text-[1.1rem] font-bold">{e.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
                    {e.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Working Philosophy */}
      <section className="section bg-white">
        <div className="container-page">
          <Reveal>
            <span className="eyebrow">{t("whyEyebrow")}</span>
            <h2 className="display-2 mt-3 max-w-3xl text-balance">
              {t("philosophyTitle")}
            </h2>
            <p className="lead mt-5 max-w-3xl text-pretty">{t("philosophyBody")}</p>
            <p className="lead mt-4 max-w-3xl text-pretty">{t("whyBody")}</p>
            <Link href="/contact" className="btn btn-primary mt-8">
              {tCommon("getInTouch")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("teamEyebrow")}
            title={t("teamTitle")}
            subtitle={t("teamSubtitle")}
          />
          <div className="mt-8">
            <Badge variant="sample">{tCommon("teamPlaceholder")}</Badge>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <Reveal key={m.id}>
                <div className="flex h-full flex-col items-center rounded-lg border border-[var(--color-border)] bg-white p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-brand-navy)] text-[1.1rem] font-bold text-white">
                    {m.initials}
                  </div>
                  <h3 className="mt-4 text-[1rem] font-bold">{m.role[locale]}</h3>
                  <p className="mt-1 text-[0.82rem] text-[var(--color-ink-muted)]">
                    {m.department[locale]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <InquiryCTA
        titleKey="inquireCtaTitle"
        bodyKey="inquireCtaBody"
      />
    </>
  );
}
