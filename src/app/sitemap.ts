import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getServiceSlugs } from "@/data/services";
import { getProjectSlugs } from "@/data/projects";
import { getProductSlugs } from "@/data/products";
import { getInsightSlugs } from "@/data/insights";

const BASE_URL = "https://spacegrid.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/products",
    "/insights",
    "/contact",
  ];

  const serviceSlugs = getServiceSlugs();
  const projectSlugs = getProjectSlugs();
  const productSlugs = getProductSlugs();
  const insightSlugs = getInsightSlugs();

  const entries: MetadataRoute.Sitemap = [];

  // Static routes for each locale
  for (const locale of routing.locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${BASE_URL}/${l}${route}`]),
          ),
        },
      });
    }
    // Service detail
    for (const slug of serviceSlugs) {
      entries.push({
        url: `${BASE_URL}/${locale}/services/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    // Project detail
    for (const slug of projectSlugs) {
      entries.push({
        url: `${BASE_URL}/${locale}/projects/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
    // Product detail
    for (const slug of productSlugs) {
      entries.push({
        url: `${BASE_URL}/${locale}/products/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
    // Insight detail
    for (const slug of insightSlugs) {
      entries.push({
        url: `${BASE_URL}/${locale}/insights/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
