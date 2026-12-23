import type { Metadata } from "next";
import { DealershipSolutionView } from "@/components/public/DealershipSolutionView";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata("/solutions/dealership", "Capacitor Dealership Program | CAPCO", "Apply to become a CAPCO capacitor dealer and discuss product supply, technical support and market requirements with the team.", ["capacitor dealership India", "capacitor distributor program"]);

export default function DealershipSolutionsPage() {
  return <DealershipSolutionView />;
}
