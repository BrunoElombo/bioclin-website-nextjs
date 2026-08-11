import { Figtree, Noto_Sans } from "next/font/google";
import { getDictionary } from "@/content";
import { defaultLocale, isLocale, localeNames, locales } from "@/i18n/config";
import { siteUrl } from "@/site.config";
import "../globals.css";

/**
 * No `weight` list on purpose. Both families are variable fonts, so omitting it
 * fetches one file per family covering the whole axis instead of one static cut
 * per weight — two requests rather than seven, and every weight the design uses
 * (400, 500, 600, 700) keeps working.
 */
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

/** Both locales are prerendered at build time. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const active = isLocale(locale) ? locale : defaultLocale;

  return {
    // Absolute URLs in canonical, hreflang and og:image are built from this. Set
    // NEXT_PUBLIC_SITE_URL at deploy time; the fallback only keeps dev honest.
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: dict.brand.name,
    // The lab is found by discipline and by city, so name both.
    keywords: [
      dict.brand.name,
      dict.brand.tagline,
      ...dict.services.items.map((item) => item.title),
      "Yaoundé",
      "Cameroun",
    ],
    alternates: {
      canonical: `/${active}`,
      // hreflang pairs tell search engines the two pages are translations.
      languages: Object.fromEntries([
        ...locales.map((l) => [localeNames[l].htmlLang, `/${l}`]),
        ["x-default", `/${defaultLocale}`],
      ]),
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: dict.brand.name,
      url: `/${active}`,
      locale: localeNames[active].htmlLang.replace("-", "_"),
      alternateLocale: locales
        .filter((l) => l !== active)
        .map((l) => localeNames[l].htmlLang.replace("-", "_")),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

/**
 * Structured data. Search engines read the opening hours, the address and the
 * eight disciplines from here rather than inferring them from the layout, which
 * is what earns a local business its map panel.
 *
 * Note what is absent: no `aggregateRating`. The ratings on the page are
 * placeholders, and publishing them as structured data would be filing a fake
 * review score with Google. Add it in the same commit that wires up the real
 * Google feed, not before.
 */
function businessSchema(dict, active) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${siteUrl}/${active}#laboratory`,
    name: dict.brand.name,
    description: dict.meta.description,
    url: `${siteUrl}/${active}`,
    image: `${siteUrl}/logo.png`,
    logo: `${siteUrl}/logo.png`,
    telephone: dict.brand.phone,
    email: dict.brand.email,
    sameAs: [dict.brand.facebook],
    address: {
      "@type": "PostalAddress",
      streetAddress: dict.brand.address,
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    areaServed: { "@type": "City", name: "Yaoundé" },
    availableService: dict.services.items.map((item) => ({
      "@type": "MedicalTest",
      name: item.title,
      description: item.body,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days,
        opens: "06:30",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "07:00",
        closes: "14:00",
      },
    ],
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A5E80",
};

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const active = isLocale(locale) ? locale : defaultLocale;
  const dict = await getDictionary(active);

  return (
    <html
      lang={localeNames[active].htmlLang}
      className={`${figtree.variable} ${notoSans.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // The payload is our own object, serialised here, not user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema(dict, active)) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-phi-3 focus:top-phi-3 focus:z-50 focus:rounded-phi-1 focus:bg-brand-600 focus:px-phi-3 focus:py-phi-2 focus:font-sans focus:font-semibold focus:text-on-dark"
        >
          {dict.ui.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
