import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      canvas: "./src/utils/empty.ts",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        // Global defensive security headers for all routes
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        // Public images and icons: 1 year immutable cache
        source: "/:path*.(svg|png|jpg|jpeg|webp|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Metadata text files (robots.txt, ads.txt, llms.txt): 1 hour cache so updates propagate fast
        source: "/:path*.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // Homepage: 1 hr browser cache, 24 hr edge cache, 7 day stale-while-revalidate
        source: "/",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // All tool pages & static routes: 1 hr browser cache, 24 hr edge cache, 7 day stale-while-revalidate
        source: "/:slug([a-zA-Z0-9_-]+)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Blog guides: 1 hr browser cache, 24 hr edge cache, 7 day stale-while-revalidate
        source: "/blog/:slug*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Keep API routes out of search indexes
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
      },
      {
        source: "/page-sitemap.xml",
        destination: "/sitemap.xml",
      },
    ];
  },
  async redirects() {
    const legacySlugs = [
      "bitcoin-address-generator",
      "heart-symbols-unicode",
      "random-ipv6-generator",
      "ip-extractor",
      "random-domain-generator",
      "ssn-extractor",
      "extract-uuid-guid",
      "phone-number-extractor",
      "what-is-my-ip-address",
      "random-guid-generator",
      "alchemical-symbols-unicode",
      "mac-address-extractor",
      "bitcoin-address-extractor",
      "random-mac-generator",
      "fake-ip-generator",
      "letter-like-symbols-unicode",
      "px-to-em-rem-to-pixel-converter-online-tool",
      "latin-alphabet-symbols-unicode",
      "ipv6-extractor",
      "random-ip-generator-online-tool",
    ];
    return legacySlugs.flatMap((slug) => [
      { source: `/${slug}`, destination: "/", permanent: true },
      { source: `/${slug}/:path*`, destination: "/", permanent: true },
    ]);
  },
};

export default nextConfig;

