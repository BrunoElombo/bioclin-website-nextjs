import { siteUrl } from "@/site.config";

/**
 * Everything is public, so the only real job here is pointing crawlers at the
 * sitemap. `/_next/` is disallowed to keep build assets out of the index; it
 * does not block the image optimiser, which serves from `/_next/image`.
 */
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/_next/static/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
