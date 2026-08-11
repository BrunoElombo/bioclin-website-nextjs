"use client";

import { useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { localeNames, locales, switchLocalePath } from "@/i18n/config";

/**
 * Two locales, so a segmented toggle beats a dropdown: the alternative is
 * visible and reachable in one click. Each option is a real link, which keeps
 * both language versions crawlable and lets people open one in a new tab.
 *
 * `tone="light"` is the variant for dark grounds (footer).
 *
 * Takes `label` rather than the whole dictionary: this is a client component, so
 * every prop is serialised into the page payload.
 */
export default function LanguageSwitcher({ label, locale, tone = "dark", className = "" }) {
  const pathname = usePathname();
  // The switcher renders in the header, the mobile bar and the footer, so the
  // label id has to be unique per instance.
  const labelId = useId();

  const shell =
    tone === "light"
      ? "border-white/25 bg-white/10"
      : "border-line bg-canvas";

  const idle =
    tone === "light"
      ? "text-on-dark-muted hover:text-on-dark"
      : "text-ink-muted hover:text-brand-700";

  const active =
    tone === "light"
      ? "bg-white text-brand-800"
      : "bg-brand-600 text-on-dark";

  return (
    <div
      className={`inline-flex items-center gap-phi-0 rounded-full border p-[3px] ${shell} ${className}`}
    >
      <Globe
        className={`ml-phi-0 h-4 w-4 shrink-0 ${
          tone === "light" ? "text-on-dark-muted" : "text-ink-muted"
        }`}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="sr-only" id={labelId}>
        {label}
      </span>
      <ul className="flex items-center" aria-labelledby={labelId}>
        {locales.map((code) => {
          const isCurrent = code === locale;
          return (
            <li key={code}>
              <Link
                href={switchLocalePath(pathname, code)}
                hrefLang={localeNames[code].htmlLang}
                lang={localeNames[code].htmlLang}
                aria-current={isCurrent ? "true" : undefined}
                className={`inline-flex h-8 min-w-9 items-center justify-center rounded-full px-phi-1 font-sans text-caption font-bold tracking-[0.04em] transition-colors duration-200 ${
                  isCurrent ? active : idle
                }`}
              >
                <span aria-hidden="true">{localeNames[code].short}</span>
                <span className="sr-only">{localeNames[code].label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
