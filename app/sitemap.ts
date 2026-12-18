import type { MetadataRoute } from "next";
import { publicProducts } from "@/lib/publicProducts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://capco-psi.vercel.app";
  const pages = ["/", "/about", "/products", "/gallery", "/careers", "/contact", "/solutions/oem", "/solutions/industrial-enquiry", "/solutions/dealership", "/regions/global", "/regions/uae", "/regions/usa", "/regions/sri-lanka", "/regions/bangladesh", "/regions/turkey", "/regions/africa", "/regions/egypt"];
  return [...pages.map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const })), ...publicProducts.filter((p) => p.slug !== "customized-capacitor").map((p) => ({ url: `${base}/products/${p.slug}`, changeFrequency: "monthly" as const }))];
}
