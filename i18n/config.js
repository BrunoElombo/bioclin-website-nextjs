/**
 * Locale registry.
 *
 * French is the default — Bioclin operates in Yaoundé. English is served on
 * `/en` and negotiated from `Accept-Language` for first-time visitors.
 * Adding a locale means: one entry here plus one dictionary in `content/`.
 */

export const locales = ["fr", "en"];

export const defaultLocale = "fr";

export const localeNames = {
  fr: { label: "Français", short: "FR", htmlLang: "fr-CM" },
  en: { label: "English", short: "EN", htmlLang: "en" },
};

export function isLocale(value) {
  return locales.includes(value);
}

/** Swap the locale segment of a pathname: ("/en/", "fr") -> "/fr/". */
export function switchLocalePath(pathname, locale) {
  const segments = pathname.split("/");
  // segments[0] is the empty string before the leading slash.
  if (isLocale(segments[1])) {
    segments[1] = locale;
    return segments.join("/") || "/";
  }
  return `/${locale}${pathname === "/" ? "" : pathname}`;
}
