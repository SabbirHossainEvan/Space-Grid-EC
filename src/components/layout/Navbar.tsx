"use client";

import type { Locale } from "@/i18n/routing";
import { EASE_OUT } from "@/lib/motion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const mainNav = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "products", href: "/products" },
  { key: "insights", href: "/insights" },
  { key: "contact", href: "/contact" },
] as const;

export function Navbar() {
  const t = useTranslations("Nav");
  const tServices = useTranslations("ServicesNav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const switchLocale = (next: "en" | "bn") => {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
    setMobileOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid
          ? "bg-white/95 backdrop-blur border-b border-[var(--color-border)]"
          : "bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-[var(--color-brand-navy)]"
      >
        {t("skipToContent")}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        {/* Logo — full brand logo (mark + wordmark + subtitle).
            Uses the light variant when the navbar is transparent over the
            dark hero, and the original when the navbar is solid white. */}
        <Link
          href="/"
          className="flex items-center"
          aria-label="SpaceGrid EC"
        >
          <Image
            src={solid ? "/spacegrid-logo.png" : "/spacegrid-logo-light.png"}
            alt="SpaceGrid EC — Tech & Design Studio"
            width={180}
            height={52}
            className="h-9 w-auto lg:h-11"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={t("servicesOverview")}
        >
          {mainNav.slice(0, 2).map((item) => (
            <NavLink
              key={item.key}
              href={item.href}
              active={isActive(item.href)}
              solid={solid}
              label={t(item.key)}
            />
          ))}

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-[0.92rem] font-semibold transition-colors",
                solid
                  ? "text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
                  : "text-white hover:bg-white/10",
                pathname.startsWith("/services") &&
                  (solid ? "text-[var(--color-brand-blue)]" : "text-white"),
              )}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
            >
              {t("services")}
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  servicesOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {servicesOpen ? (
                <motion.div
                  initial={reduce ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full z-50 mt-1 w-[20rem] -translate-x-1/2 rounded-lg border border-[var(--color-border)] bg-white p-2 shadow-xl"
                  role="menu"
                >
                  <Link
                    href="/services"
                    className="block rounded-md px-3 py-2 text-[0.85rem] font-semibold text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-tint)]"
                    onClick={() => setServicesOpen(false)}
                  >
                    {t("servicesOverview")} →
                  </Link>
                  <div className="my-1 h-px bg-[var(--color-border)]" />
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block rounded-md px-3 py-2 text-[0.92rem] text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
                      onClick={() => setServicesOpen(false)}
                    >
                      {tServices(s.slug)}
                    </Link>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {mainNav.slice(2).map((item) => (
            <NavLink
              key={item.key}
              href={item.href}
              active={isActive(item.href)}
              solid={solid}
              label={t(item.key)}
            />
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher
            locale={locale}
            solid={solid}
            onSwitch={switchLocale}
            label={t("language")}
          />
          <Link
            href="/contact"
            className="btn btn-primary hidden sm:inline-flex"
          >
            {t("startProject")}
          </Link>
          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-md lg:hidden",
              solid
                ? "text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-tint)]"
                : "text-white hover:bg-white/10",
            )}
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden"
          >
            <motion.nav
              initial={reduce ? undefined : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: EASE_OUT }}
              className="fixed inset-y-0 right-0 z-50 flex h-[100dvh] w-[min(86vw,24rem)] flex-col overflow-y-auto bg-white p-6 shadow-2xl"
              aria-label="Mobile"
            >
              <div className="flex items-center justify-between">
                <span className="text-[1rem] font-extrabold text-[var(--color-brand-navy)]">
                  SpaceGrid<span className="text-[var(--color-brand-blue)]">EC</span>
                </span>
                <button
                  type="button"
                  aria-label={t("closeMenu")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--color-brand-navy)] hover:bg-[var(--color-brand-tint)]"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 flex flex-col divide-y divide-[var(--color-border)]">
                <li>
                  <MobileLink href="/" label={t("home")} active={isActive("/")} onNavigate={() => setMobileOpen(false)} />
                </li>
                <li>
                  <MobileLink href="/about" label={t("about")} active={isActive("/about")} onNavigate={() => setMobileOpen(false)} />
                </li>
                <li>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-3.5 text-left text-[1rem] font-semibold text-[var(--color-ink)]"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                  >
                    {t("services")}
                    <ChevronDown
                      className={cn("h-5 w-5 transition-transform", mobileServicesOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServicesOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <Link
                          href="/services"
                          className="block py-2.5 pl-4 text-[0.92rem] font-semibold text-[var(--color-brand-blue)]"
                          onClick={() => setMobileOpen(false)}
                        >
                          {t("servicesOverview")}
                        </Link>
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="block py-2.5 pl-4 text-[0.92rem] text-[var(--color-ink-body)]"
                            onClick={() => setMobileOpen(false)}
                          >
                            {tServices(s.slug)}
                          </Link>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
                <li>
                  <MobileLink href="/projects" label={t("projects")} active={isActive("/projects")} onNavigate={() => setMobileOpen(false)} />
                </li>
                <li>
                  <MobileLink href="/products" label={t("products")} active={isActive("/products")} onNavigate={() => setMobileOpen(false)} />
                </li>
                <li>
                  <MobileLink href="/insights" label={t("insights")} active={isActive("/insights")} onNavigate={() => setMobileOpen(false)} />
                </li>
                <li>
                  <MobileLink href="/contact" label={t("contact")} active={isActive("/contact")} onNavigate={() => setMobileOpen(false)} />
                </li>
              </ul>

              <Link
                href="/contact"
                className="btn btn-primary mt-6 w-full"
                onClick={() => setMobileOpen(false)}
              >
                {t("startProject")}
              </Link>

              <div className="mt-auto pt-6 text-[0.78rem] text-[var(--color-ink-muted)]">
                Farmgate, Dhaka, Bangladesh
              </div>
            </motion.nav>
            {/* Scrim */}
            <button
              type="button"
              aria-label={t("closeMenu")}
              className="fixed inset-0 z-40 bg-black/50"
              onClick={() => setMobileOpen(false)}
              tabIndex={-1}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function NavLink({
  href,
  label,
  active,
  solid,
}: {
  href: string;
  label: string;
  active: boolean;
  solid: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-md px-3.5 py-2 text-[0.92rem] font-semibold transition-colors",
        solid
          ? active
            ? "text-[var(--color-brand-blue)]"
            : "text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
          : active
            ? "text-white"
            : "text-white hover:bg-white/10",
      )}
    >
      {label}
    </Link>
  );
}

function MobileLink({
  href,
  label,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "block py-3.5 text-[1rem] font-semibold",
        active ? "text-[var(--color-brand-blue)]" : "text-[var(--color-ink)]",
      )}
      onClick={onNavigate}
    >
      {label}
    </Link>
  );
}

function LanguageSwitcher({
  locale,
  solid,
  onSwitch,
  label,
}: {
  locale: string;
  solid: boolean;
  onSwitch: (next: "en" | "bn") => void;
  label: string;
}) {
  return (
    <div
      className="flex items-center overflow-hidden rounded-md border border-current/20 text-[0.8rem] font-semibold"
      role="group"
      aria-label={label}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onSwitch(l)}
          aria-pressed={locale === l}
          className={cn(
            "px-2.5 py-1.5 transition-colors",
            locale === l
              ? "bg-[var(--color-brand-navy)] text-white"
              : solid
                ? "text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
                : "text-white hover:bg-white/10",
          )}
        >
          {l === "en" ? "EN" : "বাংলা"}
        </button>
      ))}
    </div>
  );
}
