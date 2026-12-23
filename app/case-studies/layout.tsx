import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata(
  "/case-studies",
  "Capacitor OEM Case Studies | CAPCO Capacitors",
  "Read CAPCO capacitor application and OEM case studies covering HVAC, pumps, appliances and industrial power factor correction.",
  ["capacitor OEM case studies", "capacitor manufacturer applications"],
);

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) { return children; }
