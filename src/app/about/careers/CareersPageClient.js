"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import BenefitsSection from "./components/BenefitsSection";
import CTASection from "./components/CTASection";
import CultureGrid from "./components/CultureGrid";
import HeroSection from "./components/HeroSection";
import OpenPositions from "./components/OpenPositions";

/** @param {{ jobs: Record<string, any>[] }} props */
export default function CareersPageClient({ jobs }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="relative min-h-screen overflow-hidden bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_70%,transparent_100%)]" />
        <HeroSection />
        <CultureGrid />
        <OpenPositions jobs={jobs} />
        <BenefitsSection />
        <CTASection />
      </div>
    </LazyMotion>
  );
}
