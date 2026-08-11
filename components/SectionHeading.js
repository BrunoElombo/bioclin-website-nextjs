export default function SectionHeading({ eyebrow, title, subtitle, align = "center", tone = "dark" }) {
  const alignment = align === "left" ? "text-left" : "text-center mx-auto";
  const titleColor = tone === "light" ? "text-on-dark" : "text-brand-900";
  const subtitleColor = tone === "light" ? "text-on-dark-muted" : "text-ink-muted";
  const eyebrowColor = tone === "light" ? "text-accent-300" : "text-accent-700";

  return (
    <div className={`max-w-168 ${alignment}`}>
      {eyebrow && (
        <p
          className={`flex items-center gap-phi-1 font-sans text-caption font-bold uppercase ${eyebrowColor} ${
            align === "left" ? "" : "justify-center"
          }`}
        >
          <span aria-hidden="true" className="h-px w-phi-3 bg-accent-400" />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-phi-1 text-section font-bold sm:text-hero ${titleColor}`}>{title}</h2>
      {subtitle && <p className={`mt-phi-2 text-lead ${subtitleColor}`}>{subtitle}</p>}
    </div>
  );
}
