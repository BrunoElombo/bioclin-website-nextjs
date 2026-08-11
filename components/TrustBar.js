export default function TrustBar({ dict }) {
  const { trustBar, ui } = dict;

  return (
    <section className="border-b border-line bg-surface" aria-label={ui.partners}>
      <div className="shell py-phi-4">
        <p className="text-center font-sans text-caption font-bold uppercase text-ink-muted">
          {trustBar.label}
        </p>
        <ul className="mt-phi-3 flex flex-wrap items-center justify-center gap-x-phi-5 gap-y-phi-2">
          {trustBar.items.map((item) => (
            <li key={item} className="font-sans text-title font-semibold text-brand-800/50">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
