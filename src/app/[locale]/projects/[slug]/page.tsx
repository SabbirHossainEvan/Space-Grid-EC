import Image from "next/image";
import { MapPin, Calendar, User, Check } from "lucide-react";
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
import { GalleryGrid } from "@/components/explorers/GalleryGrid";
import { ProjectCard } from "@/components/cards";
import { Link } from "@/i18n/navigation";
import { getProjectBySlug, getProjectSlugs, getRelatedProjects } from "@/data/projects";

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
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
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title[locale]} | SpaceGridEC`,
    description: project.excerpt[locale],
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: "ProjectDetail" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  const related = getRelatedProjects(slug, project.serviceSlug, 2);

  const meta = [
    { icon: User, label: tCommon("client"), value: project.client[locale] },
    { icon: MapPin, label: tCommon("location"), value: project.location[locale] },
    { icon: Calendar, label: tCommon("year"), value: project.year },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("sampleBadge")}
        title={project.title[locale]}
        subtitle={project.excerpt[locale]}
        crumbs={[
          { label: tNav("projects"), href: "/projects" },
          { label: project.title[locale] },
        ]}
      />

      {/* Cover */}
      <section className="bg-white pt-10">
        <div className="container-page">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-surface)]">
              <Image
                src={project.cover}
                alt={project.title[locale]}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 84rem"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview + meta */}
      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">{tCommon("overview")}</span>
            <h2 className="display-2 mt-3 text-balance">
              {project.title[locale]}
            </h2>
            <p className="lead mt-5 text-pretty">{project.overview[locale]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-6">
              {meta.map((m) => (
                <div
                  key={m.label}
                  className="flex items-start gap-3 border-b border-[var(--color-border)] py-3 first:pt-0 last:border-0 last:pb-0"
                >
                  <m.icon
                    className="mt-0.5 h-4 w-4 text-[var(--color-brand-blue)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[0.75rem] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                      {m.label}
                    </dt>
                    <dd className="mt-0.5 text-[0.95rem] font-semibold text-[var(--color-ink)]">
                      {m.value}
                    </dd>
                  </div>
                </div>
              ))}
              <div className="mt-4">
                <Badge variant="sample">{t("sampleBadge")}</Badge>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Challenges + Solutions */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-lg border border-[var(--color-border)] bg-white p-6">
              <h2 className="text-[1.2rem] font-bold">{tCommon("challenges")}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--color-ink-body)]">
                {project.challenges[locale]}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-lg border border-[var(--color-border)] bg-white p-6">
              <h2 className="text-[1.2rem] font-bold">{tCommon("solutions")}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--color-ink-body)]">
                {project.solutions[locale]}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      {project.highlights.length > 0 ? (
        <section className="section bg-white">
          <div className="container-page">
            <SectionHeading
              eyebrow={tCommon("highlights")}
              title={tCommon("highlights")}
              className="sr-only"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {project.highlights.map((h, i) => (
                <Reveal key={i}>
                  <div className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-blue)] text-white">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-[0.95rem] leading-relaxed text-[var(--color-ink)]">
                      {h[locale]}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Technologies */}
      {project.technologies && project.technologies.length > 0 ? (
        <section className="section section-tint bg-[var(--color-brand-tint)]">
          <div className="container-page">
            <SectionHeading
              eyebrow={tCommon("technologies")}
              title={tCommon("technologies")}
              className="sr-only"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-[0.85rem] font-medium text-[var(--color-brand-navy)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Gallery */}
      {project.gallery.length > 0 ? (
        <section className="section bg-white">
          <div className="container-page">
            <SectionHeading
              eyebrow={tCommon("gallery")}
              title={tCommon("gallery")}
            />
            <div className="mt-8">
              <GalleryGrid
                images={project.gallery.map((g) => ({
                  src: g.src,
                  alt: g.alt,
                }))}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Related */}
      {related.length > 0 ? (
        <section className="section section-tint bg-[var(--color-brand-tint)]">
          <div className="container-page">
            <SectionHeading
              eyebrow={tCommon("relatedProjects")}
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

      <InquiryCTA titleKey="inquireCtaTitle" bodyKey="inquireCtaBody" buttonKey="inquireCtaButton" />
    </>
  );
}
