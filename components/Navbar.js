"use client";

import { useEffect, useState } from "react";
import { Facebook, Mail, Menu, MapPin, Phone, X } from "lucide-react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

/**
 * Client component, so its props are serialised into the page payload: it takes
 * the four slices of the dictionary it actually reads rather than the whole
 * thing, which would ship every service and review to the browser twice.
 */
export default function Navbar({ brand, nav, navCta, ui, locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const tel = `tel:${brand.phone.replace(/\s/g, "")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every overlay needs an escape route.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Utility strip — the plum 30% at the very top of the page, carrying the
          details a visitor looks for before anything else. Scrolls away. */}
      <div className="hidden bg-deep-800 text-on-dark lg:block">
        <div className="shell flex h-11 items-center justify-between gap-phi-3">
          <ul className="flex min-w-0 items-center gap-phi-3 text-small text-deep-200">
            <li className="flex min-w-0 items-center gap-phi-1">
              <MapPin
                className="h-4 w-4 shrink-0 text-accent-300"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="truncate">{brand.address}</span>
            </li>
            <li className="shrink-0">
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-phi-1 transition-colors duration-200 hover:text-on-dark"
              >
                <Mail className="h-4 w-4 text-accent-300" strokeWidth={1.75} aria-hidden="true" />
                {brand.email}
              </a>
            </li>
          </ul>
          <div className="flex shrink-0 items-center gap-phi-2">
            <a
              href={brand.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label={ui.facebook}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-deep-200 transition-colors duration-200 hover:bg-white/10 hover:text-on-dark"
            >
              <Facebook className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <LanguageSwitcher label={ui.languageLabel} locale={locale} tone="light" />
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled ? "border-line bg-surface/95 backdrop-blur-md" : "border-transparent bg-surface"
        }`}
      >
        <nav
          aria-label={ui.mainNav}
          className="shell flex h-19 items-center justify-between gap-phi-3"
        >
          <a
            href="#main"
            className="inline-flex min-h-11 items-center rounded-phi-1"
            aria-label={brand.name}
          >
            <Logo priority />
          </a>

          <ul className="hidden items-center gap-phi-0 lg:flex">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-phi-1 px-phi-2 font-sans text-small font-semibold text-ink-muted transition-colors duration-200 hover:text-brand-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-phi-2 lg:flex">
            <a
              href={tel}
              className="inline-flex min-h-11 items-center gap-phi-1 rounded-phi-1 px-phi-1 font-sans text-small font-semibold text-ink transition-colors duration-200 hover:text-brand-700"
            >
              <Phone className="h-4 w-4 text-brand-600" strokeWidth={2} aria-hidden="true" />
              <span className="sr-only">{ui.callUs}: </span>
              {brand.phone}
            </a>
            {/* The single rose element in the header — the 10% accent spends
                itself on the one action we want people to take. */}
            <a
              href={navCta.href}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-accent-600 px-phi-3 font-sans text-small font-bold text-on-dark transition-colors duration-200 hover:bg-accent-700"
            >
              {navCta.label}
            </a>
          </div>

          <div className="flex items-center gap-phi-1 lg:hidden">
            <LanguageSwitcher label={ui.languageLabel} locale={locale} />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? ui.closeMenu : ui.openMenu}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-phi-1 border border-line bg-canvas text-brand-800 transition-colors duration-200 hover:bg-brand-100"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-line bg-surface pb-phi-4 lg:hidden">
            <div className="shell">
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-13 items-center border-b border-line/70 font-sans text-lead font-semibold text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-phi-3 flex flex-col gap-phi-1">
                <a
                  href={navCta.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-13 items-center justify-center rounded-full bg-accent-600 px-phi-3 font-sans font-bold text-on-dark"
                >
                  {navCta.label}
                </a>
                <a
                  href={tel}
                  className="inline-flex min-h-13 items-center justify-center gap-phi-1 rounded-full border border-line px-phi-3 font-sans font-semibold text-ink"
                >
                  <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {brand.phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
