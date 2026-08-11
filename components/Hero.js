import Image from "next/image";
import { ArrowRight, BadgeCheck, CheckCircle2, FileText } from "lucide-react";
import { images } from "@/content/images";

export default function Hero({ dict }) {
  const { hero } = dict;

  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      {/* Full-bleed photograph. No alt text: the headline sitting on top says
          what the picture says, so announcing it twice only slows a screen
          reader down (WCAG 1.1.1). `priority` — it is the LCP element. */}
      <Image
        src={images.hero}
        alt=""
        fill
        priority
        // The source is 2000px wide, so asking for more than 1920 would only
        // upscale it. Quality 70 on a photograph behind a 75%-opaque scrim is
        // indistinguishable from 90 and roughly half the bytes.
        sizes="(min-width: 1920px) 1920px, 100vw"
        quality={70}
        className="object-cover object-center"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-brand-950/88 sm:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-brand-950 via-brand-950/85 to-brand-950/25 sm:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-brand-950 via-brand-950/65 to-transparent"
      />
      {/* The 30% plum, keeping its share of a band it would otherwise sit out. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-104 w-104 rounded-full bg-deep-700/35 blur-3xl"
      />

      <div className="shell relative pb-phi-5 pt-phi-5 sm:pb-phi-6 sm:pt-phi-6">
        {/* 61.8% of the band's width — the golden share of the line length. */}
        <div className="max-w-168 animate-rise">
          <p className="inline-flex items-center gap-phi-1 rounded-full border border-white/25 bg-white/10 px-phi-2 py-phi-1 font-sans text-caption font-bold uppercase text-on-dark backdrop-blur-sm">
            <BadgeCheck className="h-4 w-4 text-accent-300" strokeWidth={2} aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-phi-3 text-hero font-bold text-on-dark sm:text-display lg:text-mega">
            {hero.title}
            <br className="hidden sm:block" />{" "}
            {/* accent-300 rather than the brand rose: on a dark ground the
                lighter tint reads at 8.4:1 where -400 sits at 4.5:1. */}
            <span className="text-accent-300">{hero.titleAccent}</span>
          </h1>

          <p className="mt-phi-3 max-w-152 text-lead text-on-dark-muted">{hero.subtitle}</p>

          <div className="mt-phi-4 flex flex-col gap-phi-1 sm:flex-row sm:items-center sm:gap-phi-2">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex min-h-13 cursor-pointer items-center justify-center gap-phi-1 rounded-full bg-accent-600 px-phi-4 font-sans text-body font-bold text-on-dark shadow-lg shadow-accent-950/30 transition-colors duration-200 hover:bg-accent-700"
            >
              {hero.primaryCta.label}
              <ArrowRight
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-13 cursor-pointer items-center justify-center gap-phi-1 rounded-full border border-white/40 bg-white/10 px-phi-4 font-sans text-body font-bold text-on-dark backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
            >
              <FileText className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>

          <p className="mt-phi-3 flex items-start gap-phi-1 text-small text-on-dark-muted">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-300"
              strokeWidth={2}
              aria-hidden="true"
            />
            {hero.reassurance}
          </p>

          <ul className="mt-phi-3 flex flex-wrap gap-phi-1">
            {hero.badges.map((badge) => (
              <li
                key={badge}
                className="inline-flex items-center gap-phi-1 rounded-full border border-white/20 bg-white/5 px-phi-2 py-phi-1 text-small font-medium text-on-dark-muted"
              >
                <BadgeCheck className="h-4 w-4 text-accent-300" strokeWidth={2} aria-hidden="true" />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-phi-5 grid grid-cols-3 gap-phi-2 border-t border-white/15 pt-phi-3 animate-rise [animation-delay:120ms] sm:gap-phi-4">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-sans text-heading font-bold tabular-nums text-accent-300 sm:text-section">
                  {stat.value}
                </span>
                <span className="mt-phi-0 block text-small leading-snug text-on-dark-muted">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
