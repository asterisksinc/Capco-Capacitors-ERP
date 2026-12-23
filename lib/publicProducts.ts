import type { StaticImageData } from "next/image";
import filmRollsImage from "@/components/public/products/Capco Capacitor Film Rolls.png";
import fanCapacitorImage from "@/components/public/products/CAPCO_fan_capacitor_product_card_300PPI.png";
import motorRunCapacitorImage from "@/components/public/products/CAPCO_motor_run_capacitor_product_card_300PPI.png";
import motorStartCapacitorImage from "@/components/public/products/CAPCO_motor_start_capacitor_product_card_300PPI.png";
import capacitorBankImage from "@/components/public/products/Centered Capacitor Bank in Industrial Room.png";
import cabinetCapacitorImage from "@/components/public/products/Industrial Capacitors Inside Electrical Cabinet.png";
import submersibleHomeImage from "@/public/home/CAPCO_submersible_panel_capacitor_product_card_300PPI (1).png";
import pfcHomeImage from "@/public/home/PFC.png";
import customHomeImage from "@/public/home/Custom.png";
import lightingHomeImage from "@/public/home/light.jpeg";

export type PublicProduct = {
  slug: string;
  date: string;
  category: string;
  tagLabel?: string;
  title: string;
  author: string;
  image: string | StaticImageData;
  summary: string;
};

/** Canonical product URLs. Legacy slugs remain accepted only for permanent redirects. */
export const legacyProductSlugMap: Record<string, string> = {
  "zinc-aluminium-alloy-metalised-bopp-film": "mpp-film",
  "fan-capacitor": "fan-capacitors",
  "motor-run-capacitor": "motor-run-capacitors",
  "motor-start-capacitor": "motor-start-capacitors",
  "ac-refrigeration-washing-machine-capacitor": "appliance-capacitors",
  "lighting-luminaire-capacitor": "lighting-capacitors",
  "uv-lamp-capacitor": "uv-lamp-capacitors",
  "pfc-cylindrical-capacitor": "pfc-capacitors",
  "pfc-box-type-capacitor": "box-type-capacitors",
  "capacitor-bank": "capacitor-banks",
  "customized-capacitor": "custom-capacitors",
};

export const canonicalProductSlug = (slug: string) => legacyProductSlugMap[slug] ?? slug;
export const legacyProductSlug = (slug: string) => Object.keys(legacyProductSlugMap).find((key) => legacyProductSlugMap[key] === slug);

export const publicProducts: PublicProduct[] = [
  {
    slug: "mpp-film",
    date: "08.06.2026",
    category: "Metalized Polypropylene Film [ MPP ]",
    tagLabel: "METALIZED POLYPROPYLENE FILM [ MPP ]",
    title: "Zinc/Aluminium Alloy Metalized BOPP Film",
    author: "Russell Gold",
    image: filmRollsImage,
    summary: "In-house Leybold-metallized BOPP film engineered for self-healing, high-voltage capacitor applications with superior volumetric efficiency.",
  },
  {
    slug: "fan-capacitors",
    date: "08.02.2026",
    category: "Fan Capacitors",
    tagLabel: "FAN CAPACITOR",
    title: "Fan Capacitor",
    author: "Russell Gold",
    image: fanCapacitorImage,
    summary: "Dry/oil-filled fan capacitors (0.5–10 MFD) designed for stable torque, energy efficiency, and extended motor life in residential and industrial fans.",
  },
  {
    slug: "motor-run-capacitors",
    date: "07.27.2026",
    category: "Motor Capacitors",
    tagLabel: "MOTOR CAPACITOR",
    title: "Motor Run Capacitor",
    author: "Dan Barcelo",
    image: motorRunCapacitorImage,
    summary: "Dry-type motor run capacitors (0.5–432 MFD) engineered for sustained torque, energy efficiency, and extended motor lifespan in demanding AC applications.",
  },
  {
    slug: "motor-start-capacitors",
    date: "07.27.2026",
    category: "Motor Capacitors",
    title: "Motor Start Capacitor",
    author: "Dan Barcelo",
    image: motorStartCapacitorImage,
    summary: "Dry electrolytic motor start capacitors (40–500 MFD) engineered for maximum starting torque, rapid motor ignition, and extended service life in demanding applications.",
  },
  {
    slug: "submersible-panel-capacitor",
    date: "07.13.2026",
    category: "Motor Capacitors",
    title: "Submersible Panel Capacitor",
    author: "Dan Barcelo",
    image: submersibleHomeImage,
    summary: "Dry-type submersible panel capacitors (10–120 MFD) engineered for heat resistance, moisture protection, and sustained motor efficiency in underground pump installations.",
  },
  {
    slug: "appliance-capacitors",
    date: "06.30.2026",
    category: "Fan Capacitors",
    title: "A.C. / Refrigeration / Washing Machine Capacitor",
    author: "Dan Barcelo",
    image: "/products/ac-refrigeration-capacitor.jpg",
    summary: "P2 safety-equipped capacitors for air conditioners, refrigerators, and washing machines—delivering burst-proof reliability, self-healing performance, and enhanced motor efficiency.",
  },
  {
    slug: "lighting-capacitors",
    date: "06.18.2026",
    category: "Luminaire Capacitor",
    title: "Lighting Capacitor",
    author: "CAPCO Team",
    image: lightingHomeImage,
    summary: "Dry-type lighting capacitors (1–45 MFD) with inbuilt discharge resistors, engineered for long-life operation and heat resistance in industrial lighting applications.",
  },
  {
    slug: "uv-lamp-capacitors",
    date: "06.12.2026",
    category: "Luminaire Capacitor",
    title: "UV Lamp Capacitor",
    author: "CAPCO Team",
    image: "/products/uv-lamp-capacitor.jpg",
    summary: "Dry/oil-filled UV lamp capacitors engineered for high-frequency operation, superior heat dissipation, and reliable performance in UV curing systems up to 4000V AC.",
  },
  {
    slug: "pfc-capacitors",
    date: "06.02.2026",
    category: "Power Factor Capacitors",
    title: "PFC Cylindrical Capacitor",
    author: "CAPCO Team",
    image: cabinetCapacitorImage,
    summary: "P2 safety-equipped cylindrical capacitors (0.5–25 KVAR) designed for burst-proof operation, power factor maintenance, and enhanced electrical system stability in low-tension networks.",
  },
  {
    slug: "box-type-capacitors",
    date: "06.01.2026",
    category: "Power Factor Capacitors",
    title: "Box Type Capacitor",
    author: "CAPCO Team",
    image: pfcHomeImage,
    summary: "Box type capacitors designed for power factor maintenance, reactive power compensation and enhanced electrical system stability in low-tension networks.",
  },
  {
    slug: "capacitor-banks",
    date: "05.26.2026",
    category: "Power Factor Capacitors",
    title: "Capacitor Bank",
    author: "CAPCO Team",
    image: capacitorBankImage,
    summary: "Capacitor banks designed for power factor maintenance, reactive power compensation and enhanced electrical system stability in industrial and commercial low-tension networks.",
  },
  {
    slug: "custom-capacitors",
    date: "05.12.2026",
    category: "Power Factor Capacitors",
    title: "Customized Capacitor",
    author: "CAPCO Team",
    image: customHomeImage,
    summary: "Co-engineered electrical, thermal, and mechanical capacitor builds.",
  },
];

export const productCategories = [
  "All",
  "Metalized Polypropylene Film [ MPP ]",
  "Fan Capacitors",
  "Motor Capacitors",
  "Luminaire Capacitor",
  "Power Factor Capacitors",
];


/** Customized capacitors are made to order, so they go straight to the enquiry form instead of a product page. */
export const CUSTOM_CAPACITOR_HREF = "/contact?category=oem#enquiry-form";
export const productHref = (slug: string) =>
  canonicalProductSlug(slug) === "custom-capacitors" ? CUSTOM_CAPACITOR_HREF : `/products/${canonicalProductSlug(slug)}`;
