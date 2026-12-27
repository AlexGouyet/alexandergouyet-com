import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Posts and projects share one list on the homepage, so /blog has no page of its own.
    return [{ source: "/blog", destination: "/", permanent: false }];
  },
  async headers() {
    // Public post media can be fetched cross-origin (e.g. attaching the Rocky video to social posts).
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
