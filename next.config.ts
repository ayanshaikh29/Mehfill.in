import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  experimental: {
    // Tree-shake barrel imports — big JS saving, zero behaviour change.
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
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
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
        ],
      },
      // Invitations are rendered inside the editor's same-origin preview
      // iframe (and are safe to frame for sharing). DENY above would block
      // that — SAMEORIGIN lets the editor preview work while still stopping
      // third-party sites from framing the page.
      {
        source: "/i/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
      // Static demo sites (/site-1..9) are framed inside the same-origin
      // iPhone mockup viewer (/demo/[slug]). Override DENY with SAMEORIGIN.
      ...["site-1", "site-2", "site-3", "site-4", "site-5", "site-6", "site-7", "site-8", "site-9", "site-10", "site-11", "site-12", "site-13", "site-14"].flatMap((s) => [
        {
          source: `/${s}`,
          headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
        },
        {
          source: `/${s}/:path*`,
          headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
        },
      ]),
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0",
          },
        ],
      },
      {
        source: "/:path*.(png|jpg|jpeg|gif|webp|avif|svg|mp4|mov|ico|woff|woff2|ttf|eot)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Canonical-host enforcement (backup to middleware): www -> apex,
      // path + query preserved. http -> https is forced by the platform (HSTS).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.mehfill.in" }],
        destination: "https://mehfill.in/:path*",
        permanent: true,
      },
      // Old template demos retired — only site-1..8 are live.
      // Anything under /demos/<old-slug> goes back to /demos (site-1..8 + coming soon).
      {
        source: "/demos/eternal",
        destination: "/demos",
        permanent: true,
      },
      {
        source: "/demos/bloom",
        destination: "/demos",
        permanent: true,
      },
      {
        source: "/demos/midnight",
        destination: "/demos",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Direct /site-1..9 visits open inside the smooth iPhone mockup viewer (/demo/site-N).
        // Runs in beforeFiles so public/site-N directory doesn't bypass the rewrite;
        // the viewer's iframe loads /site-N/index.html directly.
        ...["site-1", "site-2", "site-3", "site-4", "site-5", "site-6", "site-7", "site-8", "site-9", "site-10", "site-11", "site-12", "site-13", "site-14"].flatMap((s) => [
          { source: `/${s}`, destination: `/demo/${s}` },
          { source: `/${s}/`, destination: `/demo/${s}` },
        ]),
      ],
      afterFiles: [
        {
          source: "/security.txt",
          destination: "/.well-known/security.txt",
        },
      ],
    };
  },
};

export default nextConfig;