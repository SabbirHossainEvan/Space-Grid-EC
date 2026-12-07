import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { ProductsExplorer } from "@/components/explorers/ProductsExplorer";
import { products } from "@/data/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("productsTitle"),
    description: t("productsDescription"),
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ProductsPage" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: tNav("products") }]}
      />

      <section className="section bg-white">
        <div className="container-page">
          <ProductsExplorer products={products} />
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
