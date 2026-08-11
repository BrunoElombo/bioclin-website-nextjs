import { Clock } from "lucide-react";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function WhyBioclin({ dict }) {
  const { why, hours } = dict;

  return (
    // Plum ground — the 30% taking a whole band, once, mid-page.
    <section id="why" className="band scroll-mt-24 bg-surface-alt">
      <div className="shell">
        {/* φ split: 38.2% argument, 61.8% evidence. */}
        <div className="grid gap-phi-4 lg:grid-cols-[1fr_1.618fr] lg:gap-phi-5">
          <div>
            <SectionHeading
              align="left"
              eyebrow={why.eyebrow}
              title={why.title}
              subtitle={why.subtitle}
            />

            <div className="mt-phi-4 rounded-phi-3 border border-deep-200 bg-surface p-phi-4">
              <h3 className="flex items-center gap-phi-1 font-sans text-title font-bold text-brand-900">
                <Clock className="h-5 w-5 text-deep-600" strokeWidth={1.75} aria-hidden="true" />
                {hours.title}
              </h3>
              <dl className="mt-phi-2">
                {hours.slots.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex items-baseline justify-between gap-phi-2 border-b border-line/70 py-phi-1 last:border-0 last:pb-0"
                  >
                    <dt className="text-small text-ink-muted">{slot.days}</dt>
                    <dd className="font-sans text-small font-bold tabular-nums text-ink">
                      {slot.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <ul className="grid gap-phi-2 sm:grid-cols-2">
            {why.items.map((item) => (
              <li
                key={item.title}
                className="rounded-phi-3 border border-deep-200 bg-surface p-phi-4"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-phi-2 bg-deep-100 text-deep-600">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-phi-3 font-sans text-title font-bold text-brand-900">
                  {item.title}
                </h3>
                <p className="mt-phi-1 text-small text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
