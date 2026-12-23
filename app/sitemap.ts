import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { publicProducts } from "@/lib/publicProducts";
import { caseStudies } from "@/lib/caseStudies";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ["/", "2026-12-23"], ["/about", "2026-12-23"], ["/products", "2026-12-23"], ["/certifications", "2026-12-23"],
    ["/gallery", "2026-12-23"], ["/careers", "2026-12-23"], ["/contact", "2026-12-23"], ["/case-studies", "2026-12-23"],
    ["/solutions/oem", "2026-12-23"], ["/solutions/industrial-enquiry", "2026-12-23"], ["/solutions/dealership", "2026-12-23"],
    ["/regions/global", "2026-12-23"], ["/regions/uae", "2026-12-23"], ["/regions/usa", "2026-12-23"],
    ["/regions/sri-lanka", "2026-12-23"], ["/regions/bangladesh", "2026-12-23"], ["/regions/turkey", "2026-12-23"],
    ["/regions/africa", "2026-12-23"], ["/regions/egypt", "2026-12-23"],
  ] as const;
  return [
    ...pages.map(([path, lastModified]) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency: "monthly" as const })),
    ...publicProducts.filter((p) => p.slug !== "custom-capacitors").map((product) => ({ url: `${SITE_URL}/products/${product.slug}`, lastModified: product.date, changeFrequency: "monthly" as const })),
    ...caseStudies.filter((study) => study.published).map((study) => ({ url: `${SITE_URL}/case-studies/${study.slug}`, lastModified: "2026-12-23", changeFrequency: "monthly" as const })),
  ];
}
