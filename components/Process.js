import SectionHeading from "./SectionHeading";

export default function Process({ dict }) {
  const { process } = dict;

  return (
    <section id="process" className="band scroll-mt-24 bg-surface">
      <div className="shell">
        <SectionHeading eyebrow={process.eyebrow} title={process.title} />

        <ol className="mt-phi-5 grid gap-phi-3 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <li key={step.title} className="relative">
              {/* Connector, desktop only */}
              {i < process.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-13 top-6 hidden h-px w-[calc(100%-2rem)] bg-line-strong lg:block"
                />
              )}
              <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-sans text-title font-bold tabular-nums text-on-dark ring-4 ring-brand-100">
                {i + 1}
              </span>
              <h3 className="mt-phi-3 font-sans text-title font-bold text-brand-900">
                {step.title}
              </h3>
              <p className="mt-phi-1 text-small text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
