import { NextResponse } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Every page lives under `/<locale>`, and French is the site's language.
 *
 * A visitor arriving without a locale therefore always lands on `/fr`, whatever
 * their browser advertises in `Accept-Language`: Bioclin operates in Yaoundé, so
 * French is the default for everyone, not a fallback for people whose browser
 * happens to ask for it. English stays one click away in the switcher — and
 * directly reachable at `/en`, which is what search engines are pointed at via
 * the `hreflang` pairs in `app/[locale]/layout.js`.
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, the API surface and anything with a file extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
