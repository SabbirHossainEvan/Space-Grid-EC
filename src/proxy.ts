import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Serve the default-locale (en) home directly at the bare root "/".
  // We use an INTERNAL rewrite (not a redirect) so the URL bar stays "/"
  // and the preview gateway sees HTTP 200 instead of a 307 locale redirect.
  // Explicit /en and /bn routes still work unchanged via next-intl.
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/en";
    return NextResponse.rewrite(url);
  }

  return intlMiddleware(req);
}

export const config = {
  // Match all pathnames except for
  // - â€¦ starting with /api, /_next, /_vercel
  // - â€¦ containing a dot (e.g. favicon.ico, logo.png)
  // The bare root "/" IS matched (so the rewrite above runs), but it never
  // redirects â€” it rewrites internally to /en.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
