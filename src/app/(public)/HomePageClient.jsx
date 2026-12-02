"use client";

import ClientLogosSection from "@/components/sections/ClientLogosSection";
import { DataReadinessSection } from "@/components/sections/DataReadinessSection";
import HeroSection from "@/components/sections/HeroSection";
import { PainPointsSection } from "@/components/sections/PainPointsSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import ServicesSection from "@/components/sections/ServicesSection";
import VideoScrollSection from "@/components/sections/VideoScrollSection";
import { MotionConfig } from "framer-motion";

/** @param {{ content: Record<string, any> | null }} props */
export default function HomePageClient({ content }) {
  return (
    // Honour the OS "reduce motion" setting for all framer-motion animations
    // (the CSS rule in accessibility.css only covers CSS animations).
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <HeroSection content={content?.hero} />
        <VideoScrollSection content={content?.videoScroll} />
        <ClientLogosSection content={content?.clientLogos} />
        <ServicesSection content={content?.services} />
        <ProcessTimelineSection content={content?.processTimeline} />
        <PainPointsSection content={content?.painPoints} />
        <DataReadinessSection content={content?.dataReadiness} />
      </div>
    </MotionConfig>
  );
}
