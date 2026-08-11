import Image from "next/image";
import { ArrowUpRight, Info, Star } from "lucide-react";
import GoogleMark from "./GoogleMark";
import SectionHeading from "./SectionHeading";
import { images } from "@/content/images";

/**
 * Google reviews.
 *
 * Social proof sits deliberately between the patient journey and the closing
 * CTA: the visitor has just read how we work, and reads what other people made
 * of it immediately before being asked to book.
 *
 * The rating amber is Google's own (#F4B400), like the "G" in `GoogleMark` —
 * the widget has to look like Google's, so this block is the one place the
 * 60/30/10 palette steps aside. Everything around the stars stays in the
 * system, which is what keeps the section from reading as a foreign embed.
 */
const AMBER = "#F4B400";

/**
 * A five-star row filled to `value`. The filled row is a clipped overlay of the
 * empty one, so a 4.8 lands mid-star instead of rounding up.
 *
 * Decorative: every caller pairs it with the rating in text, because colour and
 * shape alone cannot carry the score (WCAG 1.4.1).
 */
function Stars({ value, className = "h-4 w-4" }) {
  const filled = `${(Math.max(0, Math.min(5, value)) / 5) * 100}%`;
  const row = "flex w-max shrink-0 gap-phi-0";
  const glyphs = [0, 1, 2, 3, 4];

  return (
    <span className="relative inline-flex" aria-hidden="true">
      <span className={row}>
        {glyphs.map((i) => (
          <Star key={i} className={`${className} text-brand-200`} fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: filled }}>
        <span className={row}>
          {glyphs.map((i) => (
            <Star key={i} className={className} fill={AMBER} color={AMBER} strokeWidth={0} />
          ))}
        </span>
      </span>
    </span>
  );
}

/**
 * One review card. `hidden` marks the duplicated half of the marquee track, so
 * the same six reviews are not read out twice.
 */
function ReviewCard({ review, avatar, starsLabel, hidden }) {
  return (
    <li
      className="w-84 shrink-0 pe-phi-2 sm:w-96"
      aria-hidden={hidden ? "true" : undefined}
    >
      <figure className="h-full rounded-phi-3 border border-line bg-surface p-phi-3">
        <figcaption className="flex items-center gap-phi-2">
          {/* Illustrative portrait, named in the text beside it — so it adds
              nothing for a screen reader (WCAG 1.1.1). */}
          <Image
            src={avatar}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate font-sans text-small font-bold text-ink">{review.name}</p>
            <p className="truncate text-caption tracking-normal text-ink-muted">{review.meta}</p>
          </div>
          <GoogleMark className="ml-auto h-5 w-5 shrink-0" />
        </figcaption>

        <div className="mt-phi-2 flex items-center gap-phi-2">
          <Stars value={review.rating} />
          <span className="sr-only">{starsLabel.replace("{rating}", review.rating)}</span>
          <span className="text-caption tracking-normal text-ink-muted">{review.date}</span>
        </div>

        {/* <q> rather than typed quotation marks: the browser renders the pair
            the page's language calls for, guillemets under /fr, curly under /en. */}
        <blockquote className="mt-phi-2 text-small text-ink-muted">
          <q>{review.body}</q>
        </blockquote>
      </figure>
    </li>
  );
}

export default function GoogleReviews({ dict }) {
  const { reviews } = dict;
  const { summary } = reviews;

  return (
    <section id="reviews" className="band scroll-mt-24 bg-canvas">
      <div className="shell">
        <SectionHeading
          eyebrow={reviews.eyebrow}
          title={reviews.title}
          subtitle={reviews.subtitle}
        />

        {/* --------------------------------------------------- Rating summary */}
        <div className="mt-phi-5 flex flex-col gap-phi-3 rounded-phi-3 border border-line bg-surface p-phi-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-phi-3">
            <p className="font-sans text-display font-bold leading-none tabular-nums text-brand-900">
              {summary.score}
            </p>
            <div>
              <Stars value={summary.scoreValue} className="h-5 w-5" />
              {/* The score in words — the text alternative to the stars. */}
              <p className="mt-phi-1 text-small text-ink-muted">
                {summary.score} {summary.outOf} · {summary.count}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-phi-2">
            <GoogleMark className="h-6 w-6 shrink-0" />
            <a
              href={summary.cta.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-phi-1 font-sans text-small font-bold text-brand-700 transition-colors duration-200 hover:text-accent-700"
            >
              {summary.cta.label}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* ---------------------------------------------------- Review cards */}
      </div>

      {/* Full-bleed: the cards fade into the page edges, not into the shell's
          gutters, which is what makes the row read as continuous. */}
      <div className="marquee mt-phi-3 [--marquee-duration:64s] [--marquee-fade:7%]">
        <div className="marquee-track">
          <ul className="flex shrink-0">
            {reviews.items.map((review, i) => (
              <ReviewCard
                key={review.name}
                review={review}
                avatar={images.reviewAvatars[i % images.reviewAvatars.length]}
                starsLabel={reviews.starsLabel}
              />
            ))}
          </ul>
          <ul className="flex shrink-0" aria-hidden="true">
            {reviews.items.map((review, i) => (
              <ReviewCard
                key={review.name}
                review={review}
                avatar={images.reviewAvatars[i % images.reviewAvatars.length]}
                starsLabel={reviews.starsLabel}
                hidden
              />
            ))}
          </ul>
        </div>
      </div>

      <div className="shell">
        {/* Stated on the page, not just in the source: nothing above is a real
            review yet. Remove this line when the Google feed is wired in. */}
        <p className="mt-phi-3 flex items-start gap-phi-1 text-caption tracking-normal text-ink-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-deep-500" strokeWidth={1.75} aria-hidden="true" />
          {reviews.disclaimer}
        </p>
      </div>
    </section>
  );
}
