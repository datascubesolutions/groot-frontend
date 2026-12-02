// @ts-nocheck
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const brands = [
  { name: "Microsoft Azure", logo: "/svg/azure-2.svg" },
  { name: "Microsoft Fabric", logo: "/svg/fabric_48_color.svg" },
  {
    name: "Azure Databricks",
    logo: "/svg/10787-icon-service-Azure-Databricks.svg",
  },
  { name: "Microsoft AI Foundry", logo: "/svg/azureai-color.svg" },
  { name: "Google Analytics", logo: "/svg/google-analytics.svg" },
];

// Minimum items in one loop "set" so a set is always wider than the viewport
// (even on 2560px screens), otherwise the seamless -50% loop shows a gap.
const MIN_ITEMS_PER_SET = 10;
// Scroll speed: seconds per item, so speed stays constant whatever the count.
const SECONDS_PER_ITEM = 2;

// Static mask that lets the full-colour layer show only around the centre:
// this replaces the old per-frame "is this logo near the centre?" JS check.
const CENTER_MASK =
  "linear-gradient(to right, transparent calc(50% - 220px), black calc(50% - 150px), black calc(50% + 150px), transparent calc(50% + 220px))";
const EDGE_MASK =
  "linear-gradient(to right, transparent, black 10%, black 90%, transparent)";

function BrandItem({ brand, decorative, active }) {
  return (
    <div
      className="flex flex-shrink-0 items-center"
      // Loop copies are visual only; screen readers get each brand once.
      aria-hidden={decorative || undefined}
    >
      <div className="group flex items-center justify-center gap-3 px-4 py-3 md:gap-4 md:px-12 md:py-6">
        <Image
          src={brand.logo}
          alt={decorative ? "" : (brand.alt ?? `${brand.name} logo`)}
          unoptimized={brand.unoptimized}
          width={36}
          height={36}
          draggable={false}
          className={
            active
              ? "h-6 w-auto object-contain md:h-9"
              : "h-6 w-auto object-contain opacity-90 contrast-125 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:contrast-100 group-hover:grayscale-0 md:h-9"
          }
        />
        {brand.name ? (
          <span
            className={`text-nowrap text-center font-[family-name:var(--font-heading)] text-xl font-medium tracking-tight ${
              active
                ? "text-foreground"
                : "text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
            }`}
          >
            {brand.name}
          </span>
        ) : null}
      </div>
      {/* Sharp separator */}
      <div className="mx-4 block h-10 w-[1px] bg-border opacity-30 md:mx-6" />
    </div>
  );
}

function Strip({ items, setLength, active, duration }) {
  return (
    <div
      className="animate-logo-marquee flex w-max flex-nowrap items-center"
      style={{ "--marquee-duration": `${duration}s` }}
    >
      {items.map((brand, index) => (
        <BrandItem
          key={`${brand.logo}-${index}`}
          brand={brand}
          active={active}
          // Only the first copy of each brand on the base layer is announced.
          decorative={active || index >= setLength}
        />
      ))}
    </div>
  );
}

export function ClientLogosSection({ content }) {
  const dynamicBrands =
    Array.isArray(content?.logos) && content.logos.length > 0
      ? content.logos.map((logo, index) => ({
          // CMS logos are image-only: no visible caption.
          name: "",
          alt: `Client logo ${index + 1}`,
          logo,
          // CMS URLs may point at hosts not in images.remotePatterns, which
          // would make next/image throw; serve them as-is instead.
          unoptimized: true,
        }))
      : null;
  const displayBrands = dynamicBrands || brands;

  // One "set" is wide enough to cover the viewport; the strip is two sets and
  // animates by -50% (exactly one set) for a seamless loop.
  const repeats = Math.max(
    1,
    Math.ceil(MIN_ITEMS_PER_SET / displayBrands.length)
  );
  const set = Array.from({ length: repeats }, () => displayBrands).flat();
  const items = [...set, ...set];
  const duration = set.length * SECONDS_PER_ITEM;

  // Pause the CSS animation while the strip is off screen. Writes a data
  // attribute directly, so it never triggers a React re-render.
  const sectionRef = useRef(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.offscreen = entry.isIntersecting ? "false" : "true";
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b border-border/40 bg-background py-1 md:py-4"
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
      >
        {/* Base layer: muted/grayscale logos (hover still colours them). */}
        <Strip
          items={items}
          setLength={displayBrands.length}
          active={false}
          duration={duration}
        />

        {/* Highlight layer: identical strip in full colour, revealed only in
            the centre by a static mask. Both layers share the same CSS
            animation, so they stay in lock-step on the compositor. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ maskImage: CENTER_MASK, WebkitMaskImage: CENTER_MASK }}
        >
          <Strip
            items={items}
            setLength={displayBrands.length}
            active
            duration={duration}
          />
        </div>
      </div>
    </section>
  );
}

export default ClientLogosSection;
