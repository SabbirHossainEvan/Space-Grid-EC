import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/explorers/ContactForm";
import { generalFaqs } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { FacebookIcon } from "@/components/ui/BrandIcons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("contactTitle"),
    description: t("contactDescription"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ContactPage" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  const faqItems = generalFaqs.map((f) => ({
    question: f.question[locale],
    answer: f.answer[locale],
  }));

  const contactItems = [
    {
      icon: Mail,
      label: t("emailLabel"),
      value: "spacegridec@gmail.com",
      href: "mailto:spacegridec@gmail.com",
      cta: tCommon("sendEmail"),
    },
    {
      icon: Phone,
      label: t("phoneLabel"),
      value: "+880 1829-920710",
      href: "tel:+8801829920710",
      cta: tCommon("callNow"),
    },
    {
      icon: MessageCircle,
      label: t("whatsappLabel"),
      value: "+880 1829-920710",
      href: "https://wa.me/8801829920710",
      cta: tCommon("whatsapp"),
    },
    {
      icon: MapPin,
      label: t("locationLabel"),
      value: t("locationValue"),
      href: undefined,
      cta: undefined,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: tNav("contact") }]}
      />

      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          {/* Contact info */}
          <Reveal>
            <span className="eyebrow">{t("infoEyebrow")}</span>
            <h2 className="display-3 mt-3 text-balance">{t("title")}</h2>
            <p className="lead mt-4 text-pretty">{t("subtitle")}</p>

            <ul className="mt-8 flex flex-col gap-4">
              {contactItems.map((c) => (
                <li key={c.label}>
                  <div className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-tint)] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--color-brand-navy)] text-white">
                      <c.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[0.75rem] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                        {c.label}
                      </div>
                      {c.href ? (
                        <a
                          href={c.href}
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="block truncate text-[0.98rem] font-semibold text-[var(--color-brand-navy)] hover:text-[var(--color-brand-blue)]"
                        >
                          {c.value}
                        </a>
                      ) : (
                        <div className="text-[0.98rem] font-semibold text-[var(--color-brand-navy)]">
                          {c.value}
                        </div>
                      )}
                      {c.cta ? (
                        <span className="mt-1 inline-block text-[0.78rem] font-medium text-[var(--color-brand-blue)]">
                          {c.cta}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Social */}
            <div className="mt-6">
              <div className="text-[0.85rem] font-semibold text-[var(--color-ink)]">
                {t("socialLabel")}
              </div>
              <a
                href="https://www.facebook.com/spacegridec"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-3.5 py-2 text-[0.88rem] font-semibold text-[var(--color-ink)] hover:bg-[var(--color-brand-tint)]"
              >
                <FacebookIcon className="h-4 w-4 text-[var(--color-brand-blue)]" aria-hidden="true" />
                {t("facebookLabel")}
              </a>
            </div>

            {/* Map */}
            <div className="mt-6">
              <div className="text-[0.85rem] font-semibold text-[var(--color-ink)]">
                {t("mapTitle")}
              </div>
              <div className="mt-2 overflow-hidden rounded-lg border border-[var(--color-border)]">
                <iframe
                  title={t("mapTitle")}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=90.3880%2C23.7520%2C90.4020%2C23.7600&layer=mapnik&marker=23.7560%2C90.3950"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://www.openstreetmap.org/?mlat=23.7560&mlon=90.3950#map=15/23.7560/90.3950"
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-3 inline-flex text-[0.82rem]"
              >
                {t("mapTitle")}
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <span className="eyebrow">{t("formEyebrow")}</span>
            <h2 className="display-3 mt-3 text-balance">{t("formTitle")}</h2>
            <p className="lead mt-3 text-pretty">{t("formSubtitle")}</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-tint bg-[var(--color-brand-tint)]">
        <div className="container-page">
          <SectionHeading
            eyebrow={tCommon("faq")}
            title={tCommon("faq")}
          />
          <div className="mt-8 max-w-3xl">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>
    </>
  );
}
