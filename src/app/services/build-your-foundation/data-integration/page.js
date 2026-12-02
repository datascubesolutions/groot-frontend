// @ts-nocheck
"use client";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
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
} from "./components/IntegrationSections";
import {
  IntegrationPhases,
  PipelineMonitor,
} from "./components/IntegrationVisual";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function DataIntegration() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background pt-20 selection:bg-emerald-500/30">
      <div className="container mx-auto max-w-7xl px-6 pt-2 lg-short:pt-0 relative z-20">
        <Breadcrumb
          items={[
            {
              label: "Services",
              href: "/services/define-your-roadmap/maturity-assessment",
            },
            {
              label: "Build Your Foundation",
              href: "/services/build-your-foundation",
            },
            {
              label: "Data Integration",
              href: "/services/build-your-foundation/data-integration",
            },
          ]}
          className="py-3 lg-short:py-2"
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-6 pb-16 lg:pt-6 lg:pb-10 lg-short:pt-3 lg-short:pb-6">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6 max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="border-[3px] border-foreground bg-card shadow-[20px_20px_0px_0px_hsl(var(--emerald-600)/0.2)]"
          >
            {/* Top Header Row */}
            <div className="border-b-[3px] border-foreground grid grid-cols-1 md:grid-cols-3 bg-muted/30">
              <div className="p-4 md:p-6 lg-short:py-3 border-b-[3px] md:border-b-0 md:border-r-[3px] border-foreground flex items-center bg-card relative overflow-hidden">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-emerald-700 relative z-10">
                  Sub-Service 2.3
                </span>
              </div>
              <div className="p-4 md:p-6 lg-short:py-3 md:col-span-2 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-[0.3em]">
                  8-week engagement
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hidden sm:inline-block">
                    ERP · CRM · Field service · REST APIs
                  </span>
                </div>
              </div>
            </div>

            {/* Main Hero Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y-[3px] lg:divide-y-0 lg:divide-x-[3px] divide-foreground">
              {/* Main Title Block */}
              <div className="lg:col-span-8 p-8 sm:p-12 lg:p-12 lg-short:p-8 relative overflow-hidden bg-background">
                <motion.h1
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="text-[2rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[clamp(3.5rem,4.4vw,5rem)] font-black uppercase leading-[0.9] tracking-tighter text-foreground mb-8 lg:mb-6 relative z-10 lg-short:text-[3.6rem] lg-short:mb-5"
                >
                  <motion.span
                    variants={fadeIn}
                    className="block text-emerald-600"
                  >
                    Data Integration
                  </motion.span>
                  <motion.span variants={fadeIn} className="block">
                    & Pipeline Development.
                  </motion.span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="max-w-2xl text-lg sm:text-xl font-bold leading-snug text-foreground mb-12 lg:mb-8 lg-short:mb-6 border-l-[4px] border-emerald-600 pl-6 relative z-10 py-1"
                >
                  Connect your source systems to Microsoft Fabric. ERP, CRM,
                  field service software, REST APIs — we build the Data Factory
                  pipelines that keep your Lakehouse current.
                </motion.div>

                <Link href="/contact?service=integration" passHref>
                  <Button
                    variant="hero"
                    size="lg"
                    className="group relative h-auto min-h-14 py-3 whitespace-normal sm:h-16 sm:py-0 rounded-none border-[3px] border-foreground bg-foreground px-8 text-background shadow-[8px_8px_0px_0px_hsl(var(--emerald-600))] transition-[transform,box-shadow] duration-300 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none"
                  >
                    <span className="text-left text-xs sm:text-sm font-black uppercase tracking-[0.1em] sm:tracking-[0.15em]">
                      Schedule an Integration Conversation
                    </span>
                    <ChevronRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                  </Button>
                </Link>
              </div>

              {/* Visual: example pipeline monitor (built in code) */}
              <div className="lg:col-span-4 flex flex-col divide-y-[3px] divide-foreground h-full">
                <div className="lg:flex-1">
                  <PipelineMonitor />
                </div>
                <IntegrationPhases />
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
