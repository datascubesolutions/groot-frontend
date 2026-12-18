// @ts-nocheck
"use client";

import { Button } from "@/components/ui/Button";
import { CapsulePattern } from "@/components/graphics/CapsulePattern";
import { domAnimation, LazyMotion, m } from "framer-motion";
import {
  ArrowRight,
  BarChart,
  CheckCircle2,
  Database,
  FileText,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Link from "@/components/ui/AppLink";

export function DataReadinessSection({ content }) {
  const heading = content?.heading || "Not sure where to start?";
  const buttonText = content?.buttonText || "Data Readiness Score";

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="section-padding relative overflow-hidden border-t border-border bg-muted/20 text-foreground">
        {/* Subtle Grid Background */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.08)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.08)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <div className="container-padding container relative z-10 mx-auto">
          <div className="mx-auto max-w-7xl">
            {/* Split Layout */}
            <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-2">
              {/* Left - Content */}
              <div className="lg:pr-12">
                <h2 className="home-heading mb-5 text-balance md:mb-6">
                  {heading}
                </h2>

                <p className="mb-8 home-lead max-w-2xl md:mb-10">
                  Take our 2-minute{" "}
                  <span className="font-semibold text-secondary">
                    Data Readiness Assessment
                  </span>
                  . You&apos;ll get a comprehensive score, a recommended
                  starting point, and a roadmap tailored to your maturity level.
                </p>

                <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <Button
                    asChild
                    variant="hero"
                    size="xl"
                    className="group h-auto min-h-[4rem] w-full cursor-pointer px-6 py-4 text-center text-base font-bold leading-tight shadow-lg shadow-forest/20"
                  >
                    <Link href="/assessment">
                      <span className="flex items-center justify-center gap-3">
                        {buttonText}
                        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="hero-outline"
                    size="xl"
                    className="h-auto min-h-[4rem] w-full border-2 bg-card px-4 py-4 text-center text-base font-bold leading-tight text-forest shadow-sm transition-all duration-300 hover:bg-secondary/5 hover:text-forest"
                  >
                    <a
                      href="/ai-roadmap.pdf"
                      download="Groot_Data_AI_Roadmap.pdf"
                    >
                      <span className="flex items-center justify-center gap-3">
                        <FileText className="h-5 w-5 shrink-0" />
                        Download AI Roadmap
                      </span>
                    </a>
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-foreground/80 md:mt-10 md:gap-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest" />
                    Free & Instant
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest" />
                    No Credit Card
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest" />
                    Actionable PDF Report
                  </div>
                </div>
              </div>

              {/* Right - Visual Element (The Report Card) */}
              <div className="relative flex justify-center lg:justify-end">
                {/* The Card Container - Tilted and Floated */}
                <m.div
                  initial={{ y: 20, rotateX: 5, opacity: 0 }}
                  whileInView={{ y: 0, rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-2xl lg:mx-0"
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between bg-forest px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                        <BarChart className="h-4 w-4 text-primary-bright" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-birch">
                          Maturity Score
                        </div>
                        <div className="text-xs text-birch/70">
                          Generated for Acme Inc.
                        </div>
                      </div>
                    </div>
                    <span className="rounded border border-primary/20 bg-white/10 px-2 py-0.5 text-xs font-medium text-white">
                      Unified
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 md:p-8">
                    <div className="mb-6 flex items-center justify-between md:mb-8">
                      <div>
                        <div className="text-6xl font-semibold tabular-nums tracking-[-0.03em] text-foreground">
                          78
                          <span className="text-2xl font-medium text-muted-foreground">
                            /100
                          </span>
                        </div>
                        <div className="mt-1 font-bold text-primary">
                          AI Ready
                        </div>
                      </div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-forest/10 border-t-primary-text">
                        <TrendingUp className="h-6 w-6 text-primary" />
                      </div>
                    </div>

                    {/* Metrics List */}
                    <div className="space-y-4">
                      <MetricRow
                        icon={Database}
                        label="Data Integration"
                        score="92%"
                        color="bg-primary-text"
                        width="w-[92%]"
                      />
                      <MetricRow
                        icon={ShieldCheck}
                        label="Governance"
                        score="65%"
                        color="bg-forest"
                        width="w-[65%]"
                      />
                      <MetricRow
                        icon={ArrowRight}
                        label="AI Readiness"
                        score="78%"
                        color="bg-primary-text"
                        width="w-[78%]"
                      />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-foreground/80 md:mt-8">
                      <span>Analysis completed in 1.4s</span>
                      <Link
                        href="/assessment"
                        className="flex items-center gap-1.5 rounded-full bg-forest px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-forest/90 hover:shadow-md"
                      >
                        Get My Score <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </m.div>

                {/* Decorative backdrop */}
                <CapsulePattern className="-right-16 -top-6 -z-10 hidden w-80 lg:block text-forest/10" />
                <div className="absolute -bottom-10 left-0 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}

function MetricRow({ icon: Icon, label, score, color, width }) {
  return (
    <div className="flex items-center gap-4">
      <div className="rounded-lg bg-forest p-2 text-white">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <div className="mb-1.5 flex justify-between text-sm">
          <span className="font-semibold text-foreground">{label}</span>
          <span className="text-muted-foreground">{score}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-forest/10">
          <div className={`h-full ${width} ${color} rounded-full`} />
        </div>
      </div>
    </div>
  );
}
