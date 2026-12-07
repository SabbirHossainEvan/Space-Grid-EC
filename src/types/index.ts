import type { Locale } from "@/i18n/routing";

export type Bilingual = { en: string; bn: string; [key: string]: string };

export type ServiceSlug =
  | "architecture"
  | "interior-design"
  | "exterior-design"
  | "software-development"
  | "web-development"
  | "mobile-app-development";

export type ServiceCategory =
  | "architecture"
  | "interior-design"
  | "exterior-design"
  | "software-development"
  | "web-development"
  | "mobile-app-development";

export interface ServiceOffering {
  title: Bilingual;
  description: Bilingual;
}

export interface Service {
  slug: ServiceSlug;
  category: ServiceCategory;
  /** lucide-react icon name */
  icon: string;
  shortTitle: Bilingual;
  shortDescription: Bilingual;
  heroTitle: Bilingual;
  heroSubtitle: Bilingual;
  overview: Bilingual;
  offerings: ServiceOffering[];
  benefits: Bilingual[];
  process: { title: Bilingual; description: Bilingual }[];
  faqs: { question: Bilingual; answer: Bilingual }[];
}

export type ProjectCategory =
  | "architecture"
  | "interior-design"
  | "exterior-design"
  | "web-development"
  | "mobile-applications"
  | "software-solutions";

export interface ProjectGalleryImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: Bilingual;
  category: ProjectCategory;
  /** mapped service slug for related linking */
  serviceSlug: ServiceSlug;
  excerpt: Bilingual;
  cover: string;
  location: Bilingual;
  year: string;
  client: Bilingual;
  /** Sample projects are clearly tagged in the UI */
  isSample: true;
  gallery: ProjectGalleryImage[];
  overview: Bilingual;
  challenges: Bilingual;
  solutions: Bilingual;
  technologies?: string[];
  highlights: Bilingual[];
}

export type ProductCategory =
  | "saas"
  | "web-apps"
  | "mobile-apps"
  | "business-software"
  | "productivity-tools"
  | "custom-solutions";

export type ProductStatus = "live" | "coming-soon" | "in-development";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  tagline: Bilingual;
  status: ProductStatus;
  cover: string;
  logoColor: string;
  shortDescription: Bilingual;
  intro: Bilingual;
  features: Bilingual[];
  benefits: Bilingual[];
  techStack: string[];
  platforms: Bilingual[];
}

export type InsightCategory =
  | "architecture"
  | "interior-design"
  | "exterior-design"
  | "technology"
  | "software-development"
  | "design-inspiration"
  | "company-news";

export interface Insight {
  slug: string;
  title: Bilingual;
  category: InsightCategory;
  excerpt: Bilingual;
  cover: string;
  author: Bilingual;
  date: string;
  readingTime: number;
  isSample: true;
  body: Bilingual;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: Bilingual;
  role: Bilingual;
  quote: Bilingual;
  isSample: true;
}

export interface TeamMember {
  id: string;
  role: Bilingual;
  /** Initial-based avatar (we do not publish fake names) */
  initials: string;
  department: Bilingual;
  isPlaceholder: true;
}

export interface Faq {
  question: Bilingual;
  answer: Bilingual;
}

export interface NavLink {
  labelKey: string;
  href: (locale: Locale) => string;
}
