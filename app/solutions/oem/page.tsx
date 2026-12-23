import type { Metadata } from "next";
import { OemSolutionView } from "@/components/public/OemSolutionView";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata("/solutions/oem", "OEM Capacitor Solutions | CAPCO Capacitors", "Co-engineered capacitor solutions, vertically integrated manufacturing and dedicated support for equipment manufacturers.", ["OEM capacitor manufacturer India", "custom capacitors for OEMs"]);

export default function OemSolutionsPage() {
  return <OemSolutionView />;
}
