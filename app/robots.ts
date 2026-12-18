import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://capco-psi.vercel.app";
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/accountant/", "/person-a/", "/person-b/", "/productionhead/", "/sales/", "/api/", "/login"] }], sitemap: `${base}/sitemap.xml` };
}
