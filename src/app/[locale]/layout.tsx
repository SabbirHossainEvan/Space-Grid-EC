import { Inter, Hind_Siliguri } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ToastProvider } from "@/components/ui/Toast";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const tBrand = await getTranslations({ locale, namespace: "Brand" });
  const title = `${tBrand("name")} — ${tBrand("subtitle")}`;
  return {
    title: { default: title, template: `%s | SpaceGridEC` },
    description: t("homeDescription"),
    metadataBase: new URL("https://spacegrid.example"),
    alternates: {
      canonical: "/",
      languages: {
        en: "/en",
        bn: "/bn",
      },
    },
    openGraph: {
      title,
      description: t("homeDescription"),
      siteName: "SpaceGridEC",
      type: "website",
      locale: locale === "bn" ? "bn_BD" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t("homeDescription"),
    },
    icons: {
      icon: "/favicon.png",
      apple: "/favicon.png",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  // Enable static rendering for this locale.
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${hindSiliguri.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white text-[var(--color-foreground)] flex flex-col">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ToastProvider>
            <ScrollProgress />
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppWidget />
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
