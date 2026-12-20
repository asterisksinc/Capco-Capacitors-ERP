import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/catalogs/capco-product-catalog.pdf", destination: "https://drive.google.com/file/d/1fGbRi79YmpcgZUmjUKGuA0bI7KFwqQKc/view?usp=sharing", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "category", value: "dealership" }], destination: "/solutions/dealership", permanent: true },
      { source: "/gallery", has: [{ type: "query", key: "filter", value: "awards" }], destination: "/awards", permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
