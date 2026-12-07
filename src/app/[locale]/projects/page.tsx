import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { ProjectsExplorer } from "@/components/explorers/ProjectsExplorer";
import { projects } from "@/data/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("projectsTitle"),
    description: t("projectsDescription"),
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: tNav("projects") }]}
      />

      <section className="section bg-white">
        <div className="container-page">
          <ProjectsExplorer projects={projects} />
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
