import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/accountant/", "/person-a/", "/person-a-metallisation/", "/person-a-slitting/", "/person-b/", "/person-b-winding/", "/productionhead/", "/sales/", "/store-head/", "/slitting-operator/", "/spray-operator/", "/spray-qc/", "/api/", "/auth/", "/login"],
    }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
