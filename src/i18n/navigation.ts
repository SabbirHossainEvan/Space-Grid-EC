import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Lightweight navigation helpers backed by next-intl.
// `Link` automatically prefixes the current locale, so we can write
// `<Link href="/about">` and it resolves to `/en/about` or `/bn/about`.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
