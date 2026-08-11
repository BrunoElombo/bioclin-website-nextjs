import Image from "next/image";

/**
 * Brand lockup: the ribbon-sphere mark from `assets/logo.jpg` beside a type-set
 * "BIOCLIN".
 *
 * The wordmark is type rather than part of the image on purpose. The source logo
 * is a 200px raster whose own lettering occupies its bottom quarter, so at
 * header size that lettering would render about six pixels tall. Setting it in
 * Figtree keeps it sharp at every size and lets it invert for dark grounds,
 * which a JPEG cannot do — hence `tone`.
 *
 * `public/logo-mark.png` is the mark cropped out of that JPEG with its white
 * background converted to alpha, which is what lets it sit on the plum strip and
 * the petrol footer as well as on white. Regenerate it from the source with the
 * sharp snippet documented in the README if the logo file changes.
 */
export default function Logo({ className = "", tone = "dark", priority = false }) {
  const wordColor = tone === "light" ? "text-on-dark" : "text-ink";

  return (
    <span className={`flex items-center gap-phi-1 ${className}`}>
      {/* Decorative: the wordmark beside it already says "BIOCLIN". */}
      <Image
        src="/logo-mark.png"
        alt=""
        width={145}
        height={146}
        priority={priority}
        className="h-10 w-10 shrink-0"
      />
      <span className={`font-sans text-title font-bold ${wordColor}`}>BIOCLIN</span>
    </span>
  );
}
