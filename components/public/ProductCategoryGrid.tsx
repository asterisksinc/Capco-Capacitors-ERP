/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import filmRollsImage from "@/components/public/products/Capco Capacitor Film Rolls.png";
import fanCapacitorImage from "@/components/public/products/CAPCO_fan_capacitor_product_card_300PPI.png";
import industrialCapacitorImage from "@/components/public/products/Capco Industrial Capacitor Product Photo.png";
import centeredCapacitorImage from "@/components/public/products/CAPCO_Capacitor_Product_Centered_4x3.png";
import customCapacitorImage from "@/components/public/products/Industrial Capacitors Inside Electrical Cabinet.png";

const productLinks = [
  "/products?category=Metalized%20Polypropylene%20Film%20%5B%20MPP%20%5D", "/products?category=Fan%20Capacitors",
  "/products?category=Power%20Factor%20Capacitors", "/products?category=Luminaire%20Capacitor",
  "/products?category=Luminaire%20Capacitor", "/contact?category=oem#enquiry-form",
];

/** Photos for the "Browse by Product Category" cards (same order as `products`). */
const productCardImages = [
  filmRollsImage,
  fanCapacitorImage,
  industrialCapacitorImage,
  centeredCapacitorImage,
  industrialCapacitorImage,
  customCapacitorImage,
];

const products = [
  ["BOPP Substrate", "CAT: MPP-01", "Metalized Polypropylene Film (MPP)", "In-house Leybold-metallized BOPP film for self-healing, high-voltage capacitor applications.", "THICKNESS: 3.5-14 Micron", "VOLTAGE: Up to 4000V AC", "Explore MPP Film"],
  ["IS:2993 Certified", "CAT: MOT-RUN", "Fan & Motor Capacitors", "Motor run, motor start, fan, and submersible panel capacitors for HVAC, pumps, and appliances.", "RANGE: 0.5-432 MFD", "VOLTAGE: 400-440V AC", "Explore Fan & Motor"],
  ["IS:13340 Heavy Duty", "CAT: PFC-CELL", "Power Factor Correction (PFC)", "Cylindrical, box type, and capacitor banks up to 150 KVAR for industrial APFC panels.", "RANGE: 0.5-25 KVAR/Cell", "VOLTAGE: 415-440V AC", "Explore PFC Capacitors"],
  ["IS:1569 Standard", "CAT: LUM-RES", "Luminaire Capacitors", "Lighting capacitors with inbuilt discharge resistors for street lights and industrial luminaires.", "CAPACITANCE: 1-45 MFD", "RATED V: 230-250V AC", "Explore Lighting Capacitors"],
  ["High Frequency", "CAT: UV-CUR", "UV Lamp Capacitors", "High-frequency capacitors for UV curing systems in printing, coating, and industrial manufacturing.", "TUNING: Custom Build", "VOLTAGE: Up to 4000V AC", "Explore UV Capacitors"],
  ["OEM Co-Engineering", "CAT: CUST-ENG", "Customized Capacitors", "Co-engineered capacitors tailored to your electrical, thermal, and mechanical requirements.", "DIMENSIONS: Per Specification", "TERMINALS: Custom Pins/Tags", "Request Custom Solution"],
];

/** "Browse by Product Category" cards: photo with the title tag on top, then description and link.
 *  Shared by the home page and the OEM solutions page. */
export default function ProductCategoryGrid({ className = "" }: { className?: string }) {
  return (
    <div className={`product-grid grid gap-[42px] md:grid-cols-2 xl:grid-cols-3 ${className}`}>
      {products.map(([, , productTitle, productBody, , , cta], index) => (
        <article key={productTitle} className="product-card group flex flex-col overflow-hidden bg-[#f5f5f5]">
          {/* Photo with the title tag on top */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9e9e9]">
            <Image
              src={productCardImages[index]}
              alt={productTitle}
              fill
              sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
            />
            <h3 className="product-badge absolute left-5 top-5 bg-white px-4 py-2.5 text-[15px] font-medium leading-[1.2] text-[#020202] lg:text-[16px]">
              {productTitle}
            </h3>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-7 p-7 pb-10 lg:p-8 lg:pb-12">
            <p className="type-body text-[#595959]">{productBody}</p>
            <div>
              <Link href={productLinks[index]} className="home-button home-button--light">
                <span>{cta}</span>
                <img src="/figma/solutions/a9bc9.svg" alt="" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
