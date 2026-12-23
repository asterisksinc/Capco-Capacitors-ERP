import { ProductDetailView } from "@/components/public/ProductDetailView";
import { notFound, redirect } from "next/navigation";
import { CUSTOM_CAPACITOR_HREF, canonicalProductSlug, legacyProductSlugMap, publicProducts } from "@/lib/publicProducts";
import { canonicalMetadata } from "@/lib/seo";
import type { Metadata } from "next";

type ProductDetailProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  if (slug === "custom-capacitors" || slug === "customized-capacitor") redirect(CUSTOM_CAPACITOR_HREF);
  const canonicalSlug = canonicalProductSlug(slug);
  if (canonicalSlug !== slug && legacyProductSlugMap[slug]) redirect(`/products/${canonicalSlug}`);
  const product = publicProducts.find((item) => item.slug === canonicalSlug);
  if (!product) notFound();
  const index = publicProducts.findIndex((item) => item.slug === product.slug);
  const previous = publicProducts[(index + publicProducts.length - 1) % publicProducts.length];
  const next = publicProducts[(index + 1) % publicProducts.length];

  return <ProductDetailView product={product} previous={previous} next={next} />;
}

export async function generateMetadata({ params }: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = canonicalProductSlug(slug);
  const product = publicProducts.find((item) => item.slug === canonicalSlug);
  if (!product) notFound();
  const keyword = `${product.title.toLowerCase()} manufacturer India`;
  return canonicalMetadata(`/products/${product.slug}`, `${product.title} Manufacturer in India`, `${product.summary} Enquire with Capco Capacitors for OEM, distributor and industrial supply.`, [keyword, "BIS certified capacitor", "capacitor supplier India"]);
}

export function generateStaticParams() {
  return publicProducts.map((product) => ({ slug: product.slug }));
}
