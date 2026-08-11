/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A stray package-lock.json sits in the parent `sandbox/` folder; pin the
  // workspace root so Next doesn't infer it.
  outputFileTracingRoot: import.meta.dirname,
  images: {
    // Placeholder photography is served from Unsplash's CDN — see
    // `content/images.js`. Swapping in real photography means dropping the
    // files into `public/` and editing that one module; this entry can then go.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
