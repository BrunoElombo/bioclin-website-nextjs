/**
 * Wordmark. The mark carries all three brand colours in their 60/30/10
 * weighting: a petrol-blue tile (60), a plum meniscus (30), a rose level
 * line (10). `tone="light"` inverts the wordmark for dark grounds.
 */
export default function Logo({ className = "", tone = "dark" }) {
  const wordColor = tone === "light" ? "text-on-dark" : "text-ink";
  const accentColor = tone === "light" ? "text-accent-300" : "text-accent-400";

  return (
    <span className={`flex items-center gap-phi-1 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-9 w-9 shrink-0" aria-hidden="true" fill="none">
        <rect width="32" height="32" rx="10" className="fill-brand-600" />
        <path
          d="M13 8v6.2L9.2 21a2.6 2.6 0 0 0 2.2 4h9.2a2.6 2.6 0 0 0 2.2-4L19 14.2V8"
          stroke="white"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M11.4 8h9.2" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
        <path
          d="M10.6 19.4h10.8"
          className="stroke-accent-400"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-sans text-title font-bold tracking-tight ${wordColor}`}
      >
        Bio<span className={accentColor}>clin</span>
      </span>
    </span>
  );
}
