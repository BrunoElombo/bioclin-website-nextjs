/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A stray package-lock.json sits in the parent `sandbox/` folder; pin the
  // workspace root so Next doesn't infer it.
  outputFileTracingRoot: import.meta.dirname,
  images: {
    // Placeholder photography is served from Unsplash's CDN, see
    // `content/images.js`. Swapping in real photography means dropping the
    // files into `public/` and editing that one module; this entry can then go.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
    // AVIF first: roughly 20-30% smaller than WebP at the same quality, with
    // WebP behind it for anything that cannot take it.
    formats: ["image/avif", "image/webp"],
    // The sources in `content/images.js` are at most 2000px wide, so the two
    // largest default breakpoints only ever produced upscales of the same file.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Optimised derivatives are immutable; a year lets the CDN keep them.
    minimumCacheTTL: 31_536_000,
  },
  // One shared `lucide-react` chunk instead of a module per icon.
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
