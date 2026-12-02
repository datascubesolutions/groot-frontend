"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

// Animation features (incl. layout + drag) load in a separate chunk after
// hydration instead of shipping in every page's critical JavaScript.
// Public components import `m as motion`, which renders the lightweight `m`
// component and relies on this provider for its features.
const loadFeatures = () => import("framer-motion").then((mod) => mod.domMax);

/** @param {{ children: import("react").ReactNode }} props */
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={loadFeatures}>
      {/* Honour the OS "reduce motion" setting on every page (it was only
          applied on the homepage). No effect for everyone else. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
