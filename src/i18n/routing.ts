import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "bn"],
  defaultLocale: "en",
  // Always show the locale prefix so /en and /bn are both explicit.
  localePrefix: "always",
});

export type Locale = (typeof routing)["locales"][number];
