import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { InsightsExplorer } from "@/components/explorers/InsightsExplorer";
import { insights, featuredInsight } from "@/data/insights";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("insightsTitle"),
    description: t("insightsDescription"),
  };
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "InsightsPage" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: tNav("insights") }]}
      />

      <section className="section bg-white">
        <div className="container-page">
          <InsightsExplorer articles={insights} featured={featuredInsight} />
        </div>
      </section>
    </>
  );
}
