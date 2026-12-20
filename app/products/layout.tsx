import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata(
  "/products",
  "Capacitor Products | Capco Capacitors India",
  "Explore Capco capacitor products for fans, motors, pumps, appliances, lighting and power factor correction applications.",
  ["capacitor products India", "capacitor manufacturer India"],
);

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
