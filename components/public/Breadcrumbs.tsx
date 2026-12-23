import Link from "next/link";
import { SeoJsonLd } from "./SeoJsonLd";
import { SITE_URL } from "@/lib/seo";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: new URL(item.href, SITE_URL).toString() } : {}),
    })),
  };

  return (
    <>
      <SeoJsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[1800px] items-center gap-2 px-6 pt-6 text-xs text-[#666] lg:px-[60px]">
        {items.map((item, index) => (
          <span key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? <Link href={item.href} className="hover:text-[#020202]">{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </span>
        ))}
      </nav>
    </>
  );
}
