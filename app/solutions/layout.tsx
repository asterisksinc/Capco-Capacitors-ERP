import type { CSSProperties } from "react";

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ "--font-solutions": "ui-sans-serif, system-ui, sans-serif", "--font-solutions-mono": "ui-monospace, SFMono-Regular, Menlo, monospace" } as CSSProperties}>{children}</div>;
}
