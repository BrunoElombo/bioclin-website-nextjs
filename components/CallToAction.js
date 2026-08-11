import { ArrowRight, Phone } from "lucide-react";

export default function CallToAction({ dict }) {
  const { cta } = dict;

  return (
    <section id="book" className="scroll-mt-24 bg-surface pb-phi-5 sm:pb-phi-6">
      <div className="shell">
        {/* Plum panel — the deepest surface on the page, holding the single
            rose button that the whole layout has been building toward. */}
        <div className="relative overflow-hidden rounded-phi-4 bg-deep-800 px-phi-4 py-phi-5 sm:px-phi-6 sm:py-phi-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-600/25 blur-3xl" />
            <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
          </div>

          <div className="relative max-w-152">
            <p className="flex items-center gap-phi-1 font-sans text-caption font-bold uppercase text-accent-300">
              <span aria-hidden="true" className="h-px w-phi-3 bg-accent-400" />
              {cta.eyebrow}
            </p>
            <h2 className="mt-phi-1 text-section font-bold text-on-dark sm:text-hero">
              {cta.title}
            </h2>
            <p className="mt-phi-2 text-lead text-deep-200">{cta.body}</p>

            <div className="mt-phi-4 flex flex-col gap-phi-1 sm:flex-row sm:gap-phi-2">
              <a
                href={cta.primary.href}
                className="group inline-flex min-h-13 cursor-pointer items-center justify-center gap-phi-1 rounded-full bg-accent-600 px-phi-4 font-sans text-body font-bold text-on-dark transition-colors duration-200 hover:bg-accent-700"
              >
                {cta.primary.label}
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
              <a
                href={cta.secondary.href}
                className="inline-flex min-h-13 cursor-pointer items-center justify-center gap-phi-1 rounded-full border border-white/35 px-phi-4 font-sans text-body font-bold text-on-dark transition-colors duration-200 hover:bg-white/10"
              >
                <Phone className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                {cta.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
