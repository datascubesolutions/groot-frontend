"use client";

/**
 * Drop-in for SideParticles that only downloads the particle engine
 * (@tsparticles, ~58 KB gz) on devices that will actually show it.
 *
 * SideParticles itself renders nothing on the server, on screens < 1024px and
 * with "reduce motion", so gating the import on the same conditions is
 * visually identical while keeping the engine off every mobile page load.
 */
import { useMediaQuery } from "@/hooks/useMediaQuery";
import dynamic from "next/dynamic";

const SideParticles = dynamic(
  () => import("./SideParticles").then((m) => m.SideParticles),
  { ssr: false }
);

/** @param {{ side?: "left" | "right", variant?: string }} props */
export function LazySideParticles(props) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
  if (!isDesktop || prefersReducedMotion) return null;
  return <SideParticles {...props} />;
}
