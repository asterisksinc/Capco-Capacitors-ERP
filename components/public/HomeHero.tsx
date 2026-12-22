/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { PublicNav } from "./PublicChrome";
import styles from "./HomeHero.module.css";

const credentials = [
  ["4d004.svg", "ISI Certified", "ISI 2993-1 / ISI 2993-2"],
  ["ce085.svg", "ISO Quality", "9001:2008 Certified"],
  ["2ae83.svg", "CE Approved", "EU Export Standard"],
];

export type HeroAction = {
  label: string;
  href: string;
  /** Set to make the link a file download (e.g. a catalog PDF). */
  download?: string;
};

type HomeHeroProps = {
  id?: string;
  image?: string | StaticImageData;
  imageAlt?: string;
  description?: ReactNode;
  tags?: string[];
  /** Two headline lines, each revealed with the line-mask animation. */
  title?: [string, string];
  primary?: HeroAction;
  /** Pass null to show only the primary button. */
  secondary?: HeroAction | null;
  /** Colour of the angled cut at the bottom — match the next section's background. */
  cutColor?: string;
  /** Darken a bright photo so the white type stays readable. */
  overlay?: boolean;
  /** Put the description beside the buttons (bottom-right) instead of top-right; replaces the credential badges. */
  descriptionAtBottom?: boolean;
  /** Bigger description type (top-right layout only). */
  largeDescription?: boolean;
};

function HeroButton({ action, icon, className }: { action: HeroAction; icon: string; className: string }) {
  const inner = (
    <>
      <span>{action.label}</span>
      <img src={`/figma/solutions/${icon}`} alt="" />
    </>
  );
  return action.download ? (
    <a href={action.href} download={action.download} className={className}>{inner}</a>
  ) : (
    <Link href={action.href} className={className}>{inner}</Link>
  );
}

/**
 * Full-bleed page hero. Defaults render the home page; the Solutions pages pass their own
 * copy so every hero shares the same type scale, buttons, credentials and entrance motion.
 */
export default function HomeHero({
  id = "home-title",
  image = "/home/hero-factory.jpg",
  imageAlt = "CAPCO team on the capacitor manufacturing floor with assembly lines, spray booth and packed finished capacitors",
  description = (
    <>
      BIS-certified Motor Run, PFC, Lighting &amp; custom capacitors. In-house Leybold metallization, Metar winding, and 1,000+ dealers pan-India.
    </>
  ),
  tags = ["Vertically Integrated Since 1994", "Facility ID: HYD-TELANGANA-INDIA"],
  title = ["India's Most Trusted", "Capacitor Manufacturer"],
  primary = { label: "Explore Products", href: "/products" },
  secondary = { label: "Request Quote", href: "/contact?category=general#enquiry-form" },
  cutColor,
  overlay = false,
  descriptionAtBottom = false,
  largeDescription = false,
}: HomeHeroProps) {
  return (
    <section
      className={styles.hero}
      aria-labelledby={id}
      style={cutColor ? ({ "--hero-cut": cutColor } as CSSProperties) : undefined}
    >
      <div className={styles.background} data-hero-background>
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className={styles.image} />
      </div>
      <div className={styles.readabilityOverlay} aria-hidden="true" />
      {overlay && <div className={styles.overlay} aria-hidden="true" />}
      <PublicNav variant="overlay" />
      <div className={styles.content}>
        {!descriptionAtBottom && <p className={`${styles.description} ${largeDescription ? styles.descriptionLarge : ""}`} data-reveal>{description}</p>}
        <div className={styles.tags} data-reveal>
          {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className={styles.divider} />
        <h1 id={id} className={styles.title}>
          <span className={styles.line}><span>{title[0]}</span></span>
          <span className={styles.line}><span>{title[1]}</span></span>
        </h1>
        <div className={descriptionAtBottom ? styles.bottomRow : undefined}>
          <div className={styles.actions} data-reveal>
            <HeroButton action={primary} icon="490a3.svg" className={styles.button} />
            {secondary && <HeroButton action={secondary} icon="5ec8a.svg" className={`${styles.button} ${styles.secondary}`} />}
          </div>
          {descriptionAtBottom && <p className={styles.bottomDescription} data-reveal>{description}</p>}
        </div>
        {!descriptionAtBottom && (
          <div className={styles.credentials}>
            {credentials.map(([icon, title, detail]) => (
              <div className={styles.credential} key={title} data-reveal>
                <img src={`/figma/solutions/${icon}`} alt="" />
                <div><p>{title}</p><p>{detail}</p></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
