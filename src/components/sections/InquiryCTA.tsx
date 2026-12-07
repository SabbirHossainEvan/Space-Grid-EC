import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function InquiryCTA({
  namespace = "Common",
  titleKey,
  bodyKey,
  buttonKey,
}: {
  namespace?: string;
  titleKey: string;
  bodyKey: string;
  buttonKey?: string;
}) {
  const t = await getTranslations(namespace);
  const title = t(titleKey);
  const body = t(bodyKey);
  const button = buttonKey ? t(buttonKey) : t("inquireCtaButton");

  return (
    <section className="section-dark relative overflow-hidden bg-[var(--color-brand-navy)]">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="container-page relative z-10 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="display-3 text-white text-balance">{title}</h2>
          <p className="lead mx-auto mt-4 text-[var(--color-ink-inverse-muted)] text-pretty">
            {body}
          </p>
          <Link href="/contact" className="btn btn-primary mt-8">
            {button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
