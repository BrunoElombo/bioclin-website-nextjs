/**
 * Deployment-level constants — the things that are neither content nor design.
 *
 * `siteUrl` has to be absolute and correct in production: canonical links,
 * hreflang pairs, `og:image` and the JSON-LD `@id` are all built from it, and a
 * wrong value there is worse than none. Set `NEXT_PUBLIC_SITE_URL` on the host;
 * the fallback below only exists so `next build` works locally.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bioclin.cm";
