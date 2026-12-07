"use client";

import type { Locale } from "@/i18n/routing";
import { EASE_OUT } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Insight, Product, Project, Service } from "@/types";
import { cn } from "@/lib/utils";

/* ----------------------------- Service card ----------------------------- */

export function ServiceCard({ service }: { service: Service }) {
  const tServices = useTranslations("ServicesNav");
  const reduce = useReducedMotion();
  const locale = useLocale() as Locale;

  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      <TiltCard max={6} className="h-full">
        <Link
          href={`/services/${service.slug}`}
          className="group block h-full"
          aria-label={tServices(service.slug)}
        >
          <Card hover className="h-full p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-brand-tint)] text-[var(--color-brand-blue)]">
              <Icon name={service.icon} className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-[1.15rem] font-bold text-[var(--color-ink)]">
              {tServices(service.slug)}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
              {service.shortDescription[locale]}
            </p>
            <span className="link-arrow mt-4 inline-flex text-[0.85rem]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Card>
        </Link>
      </TiltCard>
    </motion.div>
  );
}

/* ----------------------------- Project card ----------------------------- */

export function ProjectCard({
  project,
  onOpenImage,
}: {
  project: Project;
  onOpenImage?: (src: string, alt: string) => void;
}) {
  const t = useTranslations("Common");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="group h-full"
    >
      <TiltCard max={7} className="h-full">
        <Card hover className="h-full overflow-hidden p-0">
          <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-brand-surface)]">
            {onOpenImage ? (
              <button
                type="button"
                className="absolute inset-0 h-full w-full"
                aria-label={t("openLightbox")}
                onClick={() => onOpenImage(project.cover, project.title[locale])}
              >
                <Image
                  src={project.cover}
                  alt={project.title[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ) : (
              <Link
                href={`/projects/${project.slug}`}
                className="absolute inset-0 h-full w-full"
                aria-label={project.title[locale]}
              >
                <Image
                  src={project.cover}
                  alt={project.title[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </Link>
            )}
            <span className="pointer-events-none absolute right-3 top-3">
              <Badge variant="sample">{t("sampleProject")}</Badge>
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[0.78rem] text-[var(--color-ink-muted)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.location[locale]}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3 className="mt-2 text-[1.2rem] font-bold text-[var(--color-ink)]">
              {project.title[locale]}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
              {project.excerpt[locale]}
            </p>
            <Link
              href={`/projects/${project.slug}`}
              className="link-arrow mt-4 inline-flex text-[0.85rem]"
            >
              {t("viewProject")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </TiltCard>
    </motion.article>
  );
}

/* ----------------------------- Product card ----------------------------- */

const statusVariant: Record<Product["status"], "live" | "soon" | "dev"> = {
  live: "live",
  "coming-soon": "soon",
  "in-development": "dev",
};

export function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("Common");
  const tStatus = useTranslations("Status");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="group h-full"
    >
      <TiltCard max={7} className="h-full">
        <Card hover className="h-full overflow-hidden p-0">
          <div
            className="relative aspect-[16/9] overflow-hidden"
            style={{ backgroundColor: product.logoColor }}
          >
            <Image
              src={product.cover}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover opacity-90 mix-blend-luminosity transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute left-3 top-3">
              <Badge variant={statusVariant[product.status]}
              >
                {tStatus(product.status)}
              </Badge>
            </div>
          </div>
          <div className="p-5 sm:p-6">
            <h3 className="text-[1.2rem] font-bold text-[var(--color-ink)]">
              {product.name}
            </h3>
            <p className="mt-1 text-[0.85rem] font-semibold text-[var(--color-brand-blue)]">
              {product.tagline[locale]}
            </p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
              {product.shortDescription[locale]}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {product.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--color-brand-tint)] px-2.5 py-1 text-[0.72rem] font-medium text-[var(--color-brand-navy)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <Link
              href={`/products/${product.slug}`}
              className="link-arrow mt-4 inline-flex text-[0.85rem]"
            >
              {t("viewProduct")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </TiltCard>
    </motion.article>
  );
}

/* ----------------------------- Insight card ----------------------------- */

export function InsightCard({ insight }: { insight: Insight }) {
  const t = useTranslations("Common");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="group h-full"
    >
      <TiltCard max={6} className="h-full">
        <Card hover className="h-full overflow-hidden p-0">
          <Link href={`/insights/${insight.slug}`} className="block">
            <div className="relative aspect-[16/9] overflow-hidden bg-[var(--color-brand-surface)]">
              <Image
                src={insight.cover}
                alt={insight.title[locale]}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </Link>
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[0.78rem] text-[var(--color-ink-muted)]">
              <span className="font-semibold uppercase tracking-wide text-[var(--color-brand-blue)]">
                {insight.category}
              </span>
              <span aria-hidden="true">·</span>
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {insight.readingTime} {t("minRead")}
              </span>
            </div>
            <h3 className="mt-2 text-[1.15rem] font-bold leading-snug text-[var(--color-ink)]">
              <Link href={`/insights/${insight.slug}`} className="hover:underline">
                {insight.title[locale]}
              </Link>
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-body)]">
              {insight.excerpt[locale]}
            </p>
            <Link
              href={`/insights/${insight.slug}`}
              className="link-arrow mt-4 inline-flex text-[0.85rem]"
            >
              {t("readArticle")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </TiltCard>
    </motion.article>
  );
}

/* ----------------------------- Stat block ----------------------------- */

export function StatBlock({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("text-center sm:text-left", className)}>
      <div className="display-2 text-[var(--color-brand-navy)]">{value}</div>
      <div className="mt-1 text-[0.9rem] font-medium text-[var(--color-ink-body)]">
        {label}
      </div>
    </div>
  );
}
