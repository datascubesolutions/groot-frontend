"use client";

import { Button } from "@/components/ui/Button";
import { m as motion } from "framer-motion";
import { ArrowUpRight, BarChart, ChevronRight, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/** @type {import("framer-motion").Variants} */
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      /** @type {import("framer-motion").Easing} */
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function HeroSection() {
  return (
    <>
      <section className="relative w-full flex flex-col border-t border-b border-border lg:min-h-[calc(var(--fit-vh)-80px)]">
        {/* Absolute full width border container to break out of any constraints */}
        <div className="relative flex flex-col lg:flex-row w-full flex-1 overflow-hidden">
          {/* Left side: Content */}
          <div className="relative flex w-full flex-col justify-center bg-[#e6f0eb] lg:w-1/2 z-10 overflow-hidden min-h-[55vh] lg:min-h-0">
            {/* Left side geometric pattern */}
            <div
              className="absolute inset-0 pointer-events-none z-0 opacity-40"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px), repeating-linear-gradient(-45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px)`,
              }}
            />

            {/* Background typographic elements to fill space */}
            <div className="absolute top-10 -left-10 z-0 select-none opacity-[0.04] pointer-events-none overflow-hidden">
              <span
                aria-hidden="true"
                className="text-[10rem] lg:text-[14rem] font-bold leading-[1.1] text-[#1b2b36] whitespace-nowrap"
              >
                ASSESS
              </span>
            </div>
            <div className="absolute bottom-10 right-0 z-0 select-none opacity-[0.04] pointer-events-none overflow-hidden">
              <span
                aria-hidden="true"
                className="text-[10rem] lg:text-[14rem] font-bold leading-[1.1] text-[#1b2b36] whitespace-nowrap"
              >
                EVOLVE
              </span>
            </div>

            {/* Inner constraint to align with 1400px container */}
            <div className="w-full max-w-[850px] mx-auto lg:ml-auto lg:mr-0 px-5 sm:px-6 lg:pl-10 xl:pl-16 lg:pr-10 py-8 lg:py-10 lg-short:py-6 relative z-10">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="relative z-10"
              >
                {/* Eyebrow */}
                <motion.div
                  variants={fadeIn}
                  className="mb-8 flex items-center gap-3 text-xs font-bold tracking-[0.2em] lg:mb-6 lg-short:mb-4 text-[#1b2b36] sm:text-sm lg:text-[15px]"
                >
                  <div className="h-3 w-3 bg-[#A8D5BA]"></div>
                  DATA STRATEGY • STOP GUESSING • START SCALING.
                </motion.div>

                {/* Headline */}
                <motion.h1
                  variants={fadeIn}
                  className="mb-6 text-[2rem] font-bold leading-[1.08] tracking-tight text-[#1b2b36] sm:text-[3rem] lg:mb-5 lg:text-[clamp(2.5rem,min(4.6vw,calc(var(--fit-vh)*0.074)),4.25rem)] lg-short:mb-4"
                >
                  Data & Analytics
                  <br />
                  Maturity
                  <br />
                  Assessment
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  variants={fadeIn}
                  className="mb-8 max-w-[650px] text-base leading-relaxed text-[#1b2b36] sm:text-lg lg:mb-7 lg:text-[clamp(1.05rem,min(1.6vw,calc(var(--fit-vh)*0.026)),1.5rem)] lg:leading-[1.55] lg-short:mb-5"
                >
                  Before you can close the gap, you need to know where the gap
                  is. We assess your current data capabilities across six
                  dimensions and show you exactly where you stand—
                  <span className="font-bold text-[#1b2b36]">
                    with evidence, not assumptions.
                  </span>
                </motion.p>

                {/* CTA */}
                <motion.div variants={fadeIn}>
                  <Link href="/contact?service=maturity-assessment" passHref>
                    <Button className="h-12 rounded-full border-none bg-forest px-8 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-forest/90 hover:shadow-lg sm:px-10 lg:h-14 lg:text-base">
                      Schedule Assessment{" "}
                      <ChevronRight className="ml-3 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>

                {/* Slogans / Stats to fill space */}
                <motion.div
                  variants={fadeIn}
                  className="mt-12 flex flex-col gap-6 sm:mt-16 sm:flex-row sm:gap-10 border-t border-[#1b2b36]/20 pt-8 relative z-20 lg:mt-[clamp(1.25rem,calc(var(--fit-vh)*0.044),2.5rem)] lg:pt-6 lg-short:pt-4"
                >
                  <div className="flex flex-col gap-1 sm:gap-2">
                    <Target className="h-5 w-5 sm:h-6 sm:w-6 text-[#1b2b36]" />
                    <span className="text-2xl font-bold text-[#1b2b36] lg:text-3xl">
                      360°
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#1b2b36]/70 sm:text-xs">
                      Holistic Analysis
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 sm:gap-2">
                    <BarChart className="h-5 w-5 sm:h-6 sm:w-6 text-[#1b2b36]" />
                    <span className="text-2xl font-bold text-[#1b2b36] lg:text-3xl">
                      6
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#1b2b36]/70 sm:text-xs">
                      Core Pillars
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 sm:gap-2">
                    <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#1b2b36]" />
                    <span className="text-2xl font-bold text-[#1b2b36] lg:text-3xl">
                      100%
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#1b2b36]/70 sm:text-xs">
                      Actionable Clarity
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Right side: Image */}
          <div className="relative flex w-full items-center justify-center bg-[#f8f9fa] lg:w-1/2 z-0 overflow-hidden min-h-[45vw] sm:min-h-[40vw] lg:min-h-0">
            {/* Right side geometric pattern */}
            <div
              className="absolute inset-0 pointer-events-none z-0 opacity-50"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px), repeating-linear-gradient(-45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px)`,
              }}
            />

            {/* Inner constraint to align with 1400px container */}
            <div className="w-full max-w-[850px] mx-auto lg:mr-auto lg:ml-0 px-5 sm:px-6 lg:pl-0 lg:pr-10 xl:pr-16 py-6 lg:py-12 lg-short:py-6 z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative mx-auto w-full lg:max-w-[min(100%,calc((var(--fit-vh)-210px)*1.25))] lg-short:max-w-[min(100%,calc((var(--fit-vh)-160px)*1.25))]"
              >
                {/* Double bordered frame for the image */}
                <div className="relative w-full border-[2px] border-border p-2 lg:p-3 bg-white">
                  <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full border-[2px] border-border bg-muted/20">
                    <Image
                      src="/images/maturity/live_radar.png"
                      alt="Data Professionals Analyzing Digital Radar"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                      priority
                    />
                    {/* Small star icon at bottom right of image */}
                    <div className="absolute bottom-4 right-4 text-white opacity-80 mix-blend-overlay">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                      </svg>
                    </div>
                  </div>

                  {/* Floating Slogan 1 */}
                  <motion.div
                    initial={{ opacity: 0, x: -20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="rounded-2xl absolute -left-2 sm:-left-6 top-8 sm:top-12 z-20 bg-[#A8D5BA] px-3 py-2 sm:px-4 sm:py-2 border border-border shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
                  >
                    <span className="text-xs sm:text-xs font-bold uppercase tracking-widest text-[#1b2b36] flex items-center gap-2">
                      <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-[#1b2b36] rounded-full"></div>
                      Identify Gaps
                    </span>
                  </motion.div>

                  {/* Floating Slogan 2 */}
                  <motion.div
                    initial={{ opacity: 0, x: 20, y: -10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="rounded-2xl absolute -right-2 sm:-right-6 bottom-8 sm:bottom-12 z-20 bg-white px-3 py-2 sm:px-4 sm:py-2 border border-border shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
                  >
                    <span className="text-xs sm:text-xs font-bold uppercase tracking-widest text-[#1b2b36] flex items-center gap-2">
                      <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-[#A8D5BA] rounded-full"></div>
                      Accelerate Growth
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
