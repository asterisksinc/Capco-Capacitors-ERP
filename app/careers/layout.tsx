import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = canonicalMetadata(
  "/careers",
  "Capco Careers | Capacitor Manufacturing Jobs in Hyderabad",
  "Explore engineering, operations and sales careers at CAPCO Capacitors in Hyderabad and Medak, Telangana.",
  ["Capco careers", "capacitor manufacturing jobs Hyderabad", "electrical manufacturing careers"],
);

export default function CareersLayout({ children }: { children: React.ReactNode }) { return children; }
