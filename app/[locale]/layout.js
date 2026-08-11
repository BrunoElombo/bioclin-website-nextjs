import { Figtree, Noto_Sans } from "next/font/google";
import { getDictionary } from "@/content";
import { defaultLocale, isLocale, localeNames, locales } from "@/i18n/config";
import "../globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${active}`,
      // hreflang pairs — tells search engines the two pages are translations.
      languages: Object.fromEntries([
        ...locales.map((l) => [localeNames[l].htmlLang, `/${l}`]),
        ["x-default", `/${defaultLocale}`],
      ]),
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: localeNames[active].htmlLang.replace("-", "_"),
      type: "website",
    },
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
