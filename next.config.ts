import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  env: {
    ENVIRONMENT: process.env.ENVIRONMENT,
  },
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 14400,
  },
  experimental: {
    useTypeScriptCli: true,
    optimizePackageImports: [
      "react-intersection-observer",
      "swiper",
      "usehooks-ts",
    ],
  },
  async redirects() {
    return [
      {
        source: "/rsvp",
        destination: "https://www.zola.com/wedding/jenandwade/rsvp",
        permanent: false,
      },
    ];
  },
  async headers() {
    const thirtyDays = 60 * 60 * 24 * 30;
    const oneYear = 31536000;
    const htmlCacheControl = `public, max-age=${thirtyDays}, s-maxage=${thirtyDays}, stale-while-revalidate=${oneYear}`;
    const devPageCacheControl = "private, no-store, must-revalidate";
    const pageCacheControl =
      process.env.NODE_ENV === "production"
        ? htmlCacheControl
        : devPageCacheControl;

    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/((?!_next|api|images).*)",
        headers: [
          {
            key: "Cache-Control",
            value: pageCacheControl,
          },
          ...securityHeaders,
        ],
      },
    ];
  },
};

const scriptSrc = [
  "'self'",
  "'unsafe-eval'",
  "'unsafe-inline'",
  "*.youtube.com",
  "*.google-analytics.com",
  "*.vercel-insights.com",
  "*.vercel.app",
  "*.googletagmanager.com",
  "vercel.live",
  "widget.zola.com",
];

const ContentSecurityPolicy = `
  default-src 'self';
  script-src ${scriptSrc.join(" ")};
  child-src *.youtube.com *.google.com *.twitter.com vercel.live;
  style-src 'self' 'unsafe-inline';
  frame-src * 'self' widget.zola.com;
  img-src * blob: data:;
  media-src 'none';
  connect-src *;
  font-src * blob: data: 'self';
  worker-src 'self' *.vercel.app;
  manifest-src 'self' *.vercel.app;
`;

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: ContentSecurityPolicy.replace(/\n/g, ""),
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

export default nextConfig;
