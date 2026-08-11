import { defaultLocale, localeNames, locales } from "@/i18n/config";
import { siteUrl } from "@/site.config";

/**
 * One entry per locale, each declaring the other as its alternate — the same
 * pairing the `hreflang` tags make, restated where crawlers look for it first.
 * French is the canonical entry, so it carries the higher priority.
 */
export default function sitemap() {
  const languages = Object.fromEntries(
    locales.map((locale) => [localeNames[locale].htmlLang, `${siteUrl}/${locale}`])
  );

  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === defaultLocale ? 1 : 0.8,
    alternates: { languages },
  }));
}
