import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata(
  "/gallery",
  "CAPCO Capacitors Gallery | Factory, Products and Certifications",
  "View CAPCO Capacitors manufacturing, products, certifications, awards and community initiatives from Hyderabad, India.",
  ["capacitor factory India", "CAPCO manufacturing gallery", "capacitor certifications"],
);

export default function GalleryLayout({ children }: { children: React.ReactNode }) { return children; }
