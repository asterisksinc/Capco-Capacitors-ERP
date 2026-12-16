"use client";

import Script from "next/script";
import { createElement } from "react";

type ProductModelViewerProps = {
  src: string;
  alt: string;
};

/**
 * Uses Google's model-viewer web component without adding a large 3D runtime
 * to the application bundle. The GLB files are served from /public.
 */
export function ProductModelViewer({ src, alt }: ProductModelViewerProps) {
  return (
    <>
      <Script
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
        strategy="afterInteractive"
      />
      {createElement("model-viewer", {
        src,
        alt,
        "camera-controls": true,
        "auto-rotate": true,
        "auto-rotate-delay": "900",
        "rotation-per-second": "8deg",
        "interaction-prompt": "none",
        "shadow-intensity": "0.65",
        exposure: "1.1",
        "environment-image": "neutral",
        "touch-action": "pan-y",
        style: {
          display: "block",
          width: "100%",
          height: "100%",
          background: "transparent",
          outline: "none",
          "--poster-color": "transparent",
        },
      })}
    </>
  );
}
