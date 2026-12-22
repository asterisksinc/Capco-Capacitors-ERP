import { SolutionPage } from "@/components/public/SolutionPage";

export function GlobalSolutionsView() {
  // The Global Solutions Figma frame is the OEM landing-page composition.
  // Reuse the measured, asset-backed implementation so this route cannot drift
  // from the reference used for the OEM page.
  return <SolutionPage variant="oem" />;
}
