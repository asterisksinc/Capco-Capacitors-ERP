import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/contact", has: [{ type: "query", key: "category", value: "dealership" }], destination: "/solutions/dealership", permanent: true },
      { source: "/gallery", has: [{ type: "query", key: "filter", value: "awards" }], destination: "/awards", permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
