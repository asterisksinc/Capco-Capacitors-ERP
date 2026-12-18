import type { Metadata } from "next";
import { seoMetadata, type SeoPath } from "./seo-metadata";

// Absolute canonicals are emitted only after the production domain is configured.
// This prevents development/preview hosts from becoming canonical URLs.
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
export const siteOrigin = configuredOrigin ? new URL(configuredOrigin).origin : undefined;

export const SITE_URL = siteOrigin ?? "https://capco-psi.vercel.app";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Capco Capacitors",
  legalName: "Dada Energies (P) Ltd.",
  foundingDate: "1994",
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
};

export function pageMetadata(path: SeoPath, canonicalPath: string = path): Metadata {
  const entry = seoMetadata[path];
  const canonical = siteOrigin ? new URL(canonicalPath, siteOrigin).toString() : undefined;

  return {
    title: entry.title,
    description: entry.description,
    keywords: [...entry.keywords],
    robots: { index: entry.indexation === "Index", follow: true },
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      siteName: "CAPCO Capacitors",
      title: entry.title,
      description: entry.description,
      ...(canonical ? { url: canonical } : {}),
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
