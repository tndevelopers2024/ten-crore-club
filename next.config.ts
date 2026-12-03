import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Hostinger's build environment refuses loopback connections, so run
    // PostCSS in worker threads instead of TCP-connected child processes.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Local images in /public work with no config. For remote images, the host
    // must be allow-listed here (next/image will refuse unknown hosts).
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/bni",
        destination: "/bni-mega-business-owners-expo-2026",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
