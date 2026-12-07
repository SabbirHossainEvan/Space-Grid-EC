import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/Reveal";

type Crumb = {
  label: string;
  href?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden section-dark bg-[var(--color-brand-navy-deep)]">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-navy)] to-[var(--color-brand-navy-deep)]"
        aria-hidden="true"
      />
      <div className="container-page relative z-10 pt-28 pb-16 lg:pt-36 lg:pb-20">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-[var(--color-ink-inverse-muted)]">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 ? (
                    <ChevronRight
                      className="h-3.5 w-3.5 opacity-60"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <Reveal>
          {eyebrow ? (
            <span className="eyebrow text-[var(--color-brand-blue-bright)]">
              {eyebrow}
            </span>
          ) : null}
          <h1 className="display-2 mt-3 max-w-3xl text-white text-balance">
            {title}
          </h1>
          {subtitle ? (
            <p className="lead mt-5 max-w-2xl text-[var(--color-ink-inverse-muted)] text-pretty">
              {subtitle}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
