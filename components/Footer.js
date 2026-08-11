import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Footer({ dict, locale }) {
  const { brand, footer, ui } = dict;

  return (
    // Deep petrol close — the 60% brand colour taking the last band, so the
    // page ends on the same note it opened with.
    <footer id="contact" className="scroll-mt-24 bg-brand-900 text-on-dark-muted">
      <div className="shell py-phi-5">
        <div className="grid gap-phi-4 lg:grid-cols-[1.618fr_1fr_1fr_1.272fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-phi-3 max-w-104 text-small text-brand-200">{footer.blurb}</p>
            <LanguageSwitcher
              label={ui.languageLabel}
              locale={locale}
              tone="light"
              className="mt-phi-3"
            />
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-sans text-caption font-bold uppercase text-on-dark">
                {col.title}
              </h3>
              <ul className="mt-phi-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-small text-brand-200 transition-colors duration-200 hover:text-accent-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="font-sans text-caption font-bold uppercase text-on-dark">
              {footer.contactTitle}
            </h3>
            <ul className="mt-phi-2 space-y-phi-1 text-small text-brand-200">
              <li className="flex gap-phi-1">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-accent-300"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{brand.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${brand.phone.replace(/\s/g, "")}`}
                  className="flex min-h-11 items-center gap-phi-1 transition-colors duration-200 hover:text-accent-300"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-accent-300"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="sr-only">{ui.callUs}: </span>
                  {brand.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="flex min-h-11 items-center gap-phi-1 transition-colors duration-200 hover:text-accent-300"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-accent-300"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {brand.email}
                </a>
              </li>
              <li>
                <a
                  href={brand.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-phi-1 transition-colors duration-200 hover:text-accent-300"
                >
                  <Facebook
                    className="h-4 w-4 shrink-0 text-accent-300"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {ui.facebook}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-phi-5 flex flex-col gap-phi-1 border-t border-white/15 pt-phi-3 text-caption tracking-normal text-brand-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. {footer.rights}
          </p>
          <p>{footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}
