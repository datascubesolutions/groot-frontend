"use client";

import { Button } from "@/components/ui/Button";
import { m as motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import {
  CaseStudiesSection,
  CtaSection,
  DeliverablesSection,
  FaqSection,
  ProblemSection,
  ProcessSection,
} from "./components/ModernizationSections";
import { MigrationMap, MigrationPhases } from "./components/MigrationVisual";

/** @type {import('framer-motion').Variants} */
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/** @type {import('framer-motion').Variants} */
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function DataModernization() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background pt-20 selection:bg-emerald-500/30">
      {/* Hero Section */}
      <section className="relative pt-4 pb-10 lg:pt-8 flex lg:min-h-[calc(var(--fit-vh)-80px)] items-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        <div className="container w-full relative z-10 mx-auto max-w-[1536px] px-4 xl:px-8 2xl:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="border-[3px] border-foreground bg-card shadow-[20px_20px_0px_0px_hsl(var(--emerald-600)/0.2)]"
          >
            {/* Main Hero Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y-[3px] lg:divide-y-0 lg:divide-x-[3px] divide-foreground">
              {/* Main Title Block */}
              <div className="lg:col-span-8 p-6 sm:p-10 lg:p-14 lg-short:p-10 relative overflow-hidden bg-background">
                <motion.h1
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem] font-black uppercase leading-[0.9] tracking-tighter text-foreground mb-6 lg:mb-5 relative z-10 lg-short:mb-5 lg-short:text-[3.6rem]"
                >
                  <motion.span
                    variants={fadeIn}
                    className="block text-emerald-600"
                  >
                    Data Modernization
                  </motion.span>
                  <motion.span variants={fadeIn} className="block">
                    To Microsoft Fabric.
                  </motion.span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="max-w-2xl text-base sm:text-lg lg:text-xl font-bold leading-snug text-foreground mb-8 lg-short:mb-6 border-l-[4px] border-emerald-600 pl-6 relative z-10 py-1"
                >
                  Migrate from legacy Azure services or on-premises systems to
                  Microsoft Fabric. We handle the complexity so your business
                  keeps running.
                </motion.div>

                <Link href="/contact?service=modernization" passHref>
                  <Button
                    variant="hero"
                    size="lg"
                    className="group relative h-auto min-h-14 py-3 whitespace-normal sm:h-16 sm:py-0 rounded-none border-[3px] border-foreground bg-foreground px-6 sm:px-8 text-background shadow-[8px_8px_0px_0px_hsl(var(--emerald-600))] transition-[transform,box-shadow] duration-300 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none"
                  >
                    <span className="text-left text-xs sm:text-sm font-black uppercase tracking-[0.1em] sm:tracking-[0.15em]">
                      Schedule a Migration Assessment
                    </span>
                    <ChevronRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                  </Button>
                </Link>
              </div>

              {/* Visual: example migration plan (built in code, readable at any size) */}
              <div className="lg:col-span-4 flex flex-col divide-y-[3px] divide-foreground h-full">
                <div className="lg:flex-1">
                  <MigrationMap />
                </div>
                <MigrationPhases />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ProblemSection />
      <DeliverablesSection />
      <ProcessSection />
      <CaseStudiesSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
