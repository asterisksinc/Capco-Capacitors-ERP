import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/catalogs/capco-product-catalog.pdf", destination: "https://drive.google.com/file/d/1fGbRi79YmpcgZUmjUKGuA0bI7KFwqQKc/view?usp=sharing", permanent: false },
      { source: "/contact", has: [{ type: "query", key: "category", value: "dealership" }], destination: "/solutions/dealership", permanent: true },
      { source: "/manufacturing", destination: "/about#manufacturing-line", permanent: true },
      { source: "/dealership", destination: "/solutions/dealership", permanent: true },
      { source: "/oem-solutions", destination: "/solutions/oem", permanent: true },
      { source: "/industrial-solutions", destination: "/solutions/industrial-enquiry", permanent: true },
      { source: "/solutions/industrial", destination: "/solutions/industrial-enquiry", permanent: true },
      { source: "/global-footprint", destination: "/regions/global", permanent: true },
      { source: "/global-footprint/:slug", destination: "/regions/:slug", permanent: true },
      { source: "/products/zinc-aluminium-alloy-metalised-bopp-film", destination: "/products/mpp-film", permanent: true },
      { source: "/products/fan-capacitor", destination: "/products/fan-capacitors", permanent: true },
      { source: "/products/motor-run-capacitor", destination: "/products/motor-run-capacitors", permanent: true },
      { source: "/products/motor-start-capacitor", destination: "/products/motor-start-capacitors", permanent: true },
      { source: "/products/ac-refrigeration-washing-machine-capacitor", destination: "/products/appliance-capacitors", permanent: true },
      { source: "/products/lighting-luminaire-capacitor", destination: "/products/lighting-capacitors", permanent: true },
      { source: "/products/uv-lamp-capacitor", destination: "/products/uv-lamp-capacitors", permanent: true },
      { source: "/products/pfc-cylindrical-capacitor", destination: "/products/pfc-capacitors", permanent: true },
      { source: "/products/pfc-box-type-capacitor", destination: "/products/box-type-capacitors", permanent: true },
      { source: "/products/capacitor-bank", destination: "/products/capacitor-banks", permanent: true },
      { source: "/products/customized-capacitor", destination: "/contact?category=oem#enquiry-form", permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/(admin|accountant|person-a|person-a-metallisation|person-a-slitting|person-b|person-b-winding|productionhead|sales|store-head|slitting-operator|spray-operator|spray-qc|api|auth)(/:path*)?",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
    }];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
