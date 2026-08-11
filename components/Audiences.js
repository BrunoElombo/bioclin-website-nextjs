import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
import { images } from "@/content/images";

/**
 * Audience segmentation — the pattern that organises a laboratory site: a
 * visitor self-identifies before reading anything technical.
 *
 * The three icon chips are the one place the palette runs at full strength
 * side by side. They are small surfaces, so the 60/30/10 budget holds: blue
 * leads, plum supports, rose closes.
 */
const chipTones = [
  "bg-brand-600 text-on-dark",
  "bg-deep-600 text-on-dark",
  "bg-accent-600 text-on-dark",
];

export default function Audiences({ dict }) {
  const { audiences } = dict;

  return (
    <section id="audiences" className="band scroll-mt-24 bg-canvas">
      <div className="shell">
        <SectionHeading
          eyebrow={audiences.eyebrow}
          title={audiences.title}
          subtitle={audiences.subtitle}
        />

        <ul className="mt-phi-5 grid gap-phi-3 lg:grid-cols-3">
          {audiences.items.map((item, i) => (
            <li
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-phi-3 border border-line bg-surface transition-shadow duration-200 hover:shadow-xl hover:shadow-brand-900/8"
            >
              {/* φ crop, so the photograph occupies the same ratio the layout
                  is built on. The tint keeps three unrelated photographs
                  reading as one set, and gives the chip a ground to sit on. */}
              <div className="relative aspect-[1.618] w-full overflow-hidden">
                <Image
                  src={images.audiences[item.image]}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-brand-950/55 via-brand-950/10 to-transparent"
                />
                <span
                  className={`absolute bottom-phi-2 left-phi-2 inline-flex h-13 w-13 items-center justify-center rounded-phi-2 shadow-lg shadow-brand-950/25 ${chipTones[i % chipTones.length]}`}
                >
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
              </div>

              <h3 className="mt-phi-3 px-phi-4 font-sans text-heading font-bold text-brand-900">
                {item.title}
              </h3>
              <p className="mt-phi-1 px-phi-4 text-body text-ink-muted">{item.body}</p>

              <ul className="mx-phi-4 mt-phi-3 flex-1 space-y-phi-1 border-t border-line pt-phi-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-phi-1 text-small text-ink">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-accent-400"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href={item.cta.href}
                className="mx-phi-4 mb-phi-3 mt-phi-2 inline-flex min-h-11 items-center gap-phi-1 self-start font-sans text-small font-bold text-brand-700 transition-colors duration-200 hover:text-accent-700"
              >
                {item.cta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
