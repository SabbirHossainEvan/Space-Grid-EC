import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { services } from "@/data/services";
import { FacebookIcon } from "@/components/ui/BrandIcons";

const quickLinks = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "products", href: "/products" },
  { key: "insights", href: "/insights" },
  { key: "contact", href: "/contact" },
] as const;

export function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tServices = useTranslations("ServicesNav");
  const tContact = useTranslations("ContactPage");
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark mt-auto bg-[var(--color-brand-navy-deep)] text-[var(--color-ink-inverse-muted)]">
      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Image
              src="/spacegrid-logo-light.png"
              alt="SpaceGrid EC — Tech & Design Studio"
              width={200}
              height={58}
              className="h-12 w-auto"
            />
            <p className="mt-4 max-w-xs text-[0.9rem] leading-relaxed">
              {t("blurb")}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.facebook.com/spacegridec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10"
              >
                <FacebookIcon className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="mailto:spacegridec@gmail.com"
                aria-label={tContact("emailLabel")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/8801829920710"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tContact("whatsappLabel")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label={t("quickLinksTitle")}>
            <h2 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              {t("quickLinksTitle")}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.92rem]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  {tNav("home")}
                </Link>
              </li>
              {quickLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services links */}
          <nav aria-label={t("servicesTitle")}>
            <h2 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              {t("servicesTitle")}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.92rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {tServices(s.slug)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact info */}
          <div>
            <h2 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              {t("contactTitle")}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-[0.92rem]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 text-[var(--color-brand-blue-bright)]" aria-hidden="true" />
                <a
                  href="mailto:spacegridec@gmail.com"
                  className="transition-colors hover:text-white"
                >
                  spacegridec@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 text-[var(--color-brand-blue-bright)]" aria-hidden="true" />
                <a
                  href="tel:+8801829920710"
                  className="transition-colors hover:text-white"
                >
                  +880 1829-920710
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-[var(--color-brand-blue-bright)]" aria-hidden="true" />
                <span>{tContact("locationValue")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-start justify-between gap-3 text-[0.8rem] sm:flex-row sm:items-center">
            <p>
              © {year} SpaceGridEC. {t("rights")}
            </p>
            <p className="opacity-80">{t("builtIn")}</p>
          </div>
          <p className="mt-3 text-[0.72rem] opacity-60">{t("sampleNote")}</p>
        </div>
      </div>
    </footer>
  );
}
