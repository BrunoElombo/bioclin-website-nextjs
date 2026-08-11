/**
 * Partner strip. One line, scrolling forever, fading out at both edges.
 *
 * The list is rendered twice: the first copy is the content, the second is the
 * seam-filler the animation needs and is hidden from screen readers so the names
 * are not announced twice. Spacing sits in each item's padding, not in a gap on
 * the track — see the marquee rules in globals.css.
 */
function Names({ items, hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden ? "true" : undefined}>
      {items.map((item) => (
        <li
          key={item}
          className="whitespace-nowrap pe-phi-5 font-sans text-title font-semibold text-brand-800/50"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function TrustBar({ dict }) {
  const { trustBar, ui } = dict;

  return (
    <section className="border-b border-line bg-surface" aria-label={ui.partners}>
      <div className="shell py-phi-4">
        <p className="text-center font-sans text-caption font-bold uppercase text-ink-muted">
          {trustBar.label}
        </p>
      </div>

      {/* Full-bleed, so the names fade into the page edges rather than into the
          container's gutters. */}
      <div className="marquee pb-phi-4 [--marquee-duration:38s]">
        <div className="marquee-track">
          <Names items={trustBar.items} />
          <Names items={trustBar.items} hidden />
        </div>
      </div>
    </section>
  );
}
