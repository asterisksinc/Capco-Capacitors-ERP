import type { Metadata } from "next";
import { seoMetadata, type SeoPath } from "./seo-metadata";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://capcocapacitor.com";
export const SITE_URL = new URL(configuredOrigin).origin;
export const siteOrigin = SITE_URL;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Capco Capacitors",
  legalName: "Dada Energies (P) Ltd.",
  foundingDate: "1994",
  url: SITE_URL,
  logo: `${SITE_URL}/figma/solutions/caef4.png`,
  telephone: "+91-9848014000",
  email: "info@capcocapacitor.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "E54 to E77, TSIIC Automotive Park, Muppireddypally Village, Manoharabad Mandal, Medak District",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "502336",
    addressCountry: "IN",
  },
  contactPoint: [{ "@type": "ContactPoint", telephone: "+91-9848014000", email: "info@capcocapacitor.com", contactType: "sales" }],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CAPCO Capacitors",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function pageMetadata(path: SeoPath, canonicalPath: string = path): Metadata {
  const entry = seoMetadata[path];
  const canonical = new URL(canonicalPath, SITE_URL).toString();

  return {
    title: entry.title,
    description: entry.description,
    keywords: [...entry.keywords],
    robots: { index: entry.indexation === "Index", follow: true },
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: "CAPCO Capacitors",
      title: entry.title,
      description: entry.description,
      url: canonical,
    },
    twitter: {
      card: "summary",
      title: entry.title,
      description: entry.description,
    },
  };
}

export function canonicalMetadata(path: string, title: string, description: string, keywords: string[] = []): Metadata {
  const canonical = new URL(path.startsWith("/") ? path : `/${path}`, SITE_URL).toString();
  return {
    title,
    description,
    keywords,
    robots: { index: true, follow: true },
    alternates: { canonical },
    openGraph: { type: "website", siteName: "CAPCO Capacitors", title, description, url: canonical },
    twitter: { card: "summary", title, description },
  };
}

export function regionalMetadata(
  path: string,
  title: string,
  description: string,
  languages: Record<string, string>,
  keywords: string[] = [],
): Metadata {
  const metadata = canonicalMetadata(path, title, description, keywords);
  return {
    ...metadata,
    alternates: {
      canonical: new URL(path, SITE_URL).toString(),
      languages: Object.fromEntries(Object.entries(languages).map(([language, href]) => [language, new URL(href, SITE_URL).toString()])),
    },
  };
}
