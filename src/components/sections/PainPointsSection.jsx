"use client";

import { domAnimation, LazyMotion, m } from "framer-motion";
import { ArrowRight, Bot, Database, GitMerge } from "lucide-react";
import Link from "next/link";
import LazyLottie from "@/components/ui/LazyLottie";

const painPoints = [
  {
    id: "mna",
    category: "M&A",
    icon: GitMerge,
    quote: "We acquired a company. Systems don't talk.",
    href: "/industries/private-equity-ma",
    cta: "Post-acquisition integration",
  },
  {
    id: "ops",
    category: "Operations",
    icon: Database,
    quote: "Pipelines break. Reports are late.",
    href: "/services/build-your-foundation/data-integration",
    cta: "Reliable data integration",
  },
  {
    id: "ai",
    category: "AI/R&D",
    icon: Bot,
    quote: "Every AI pilot stalls on bad data.",
    href: "/services/ai-that-ships",
    cta: "AI that ships",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

/** @param {{ content?: Record<string, any> }} props */
export function PainPointsSection({ content }) {
  const heading = content?.sectionHeading || "Sound familiar?";

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        className="section-padding relative overflow-hidden bg-background"
        aria-labelledby="pain-points-heading"
      >
        {/* Subtle background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.4)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.4)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_40%,transparent_100%)]" />

        <div className="container-padding container relative z-10 mx-auto">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
              {/* Left column: Header + Pain points */}
              <div className="lg:col-span-6">
                {/* Section header */}
                <m.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className="mb-10 md:mb-12"
                >
                  <div className="mb-6 flex items-start gap-4 md:mb-8">
                    <LazyLottie
                      src="/lottie/question.json"
                      className="h-20 w-20 shrink-0 md:h-24 md:w-24"
                    />
                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                        System diagnostics
                      </p>
                      <h2 id="pain-points-heading" className="heading-section">
                        <span className="bg-gradient-to-r from-forest to-forest/70 bg-clip-text text-transparent">
                          {heading}
                        </span>
                      </h2>
                    </div>
                  </div>
                  <p className="text-xl font-medium leading-relaxed text-foreground/80 md:text-2xl md:text-muted-foreground">
                    We&apos;ve seen all three. Let&apos;s figure out which one
                    you&apos;re facing.
                  </p>
                </m.div>

                {/* Pain points list */}
                <m.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className="space-y-3 md:space-y-2"
                >
                  {painPoints.map((point, index) => (
                    <m.div
                      key={point.id}
                      variants={itemVariants}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <Link
                        href={point.href}
                        className="group -mx-4 flex items-start gap-4 rounded-xl border border-border/40 bg-muted/30 px-4 py-4 transition-colors hover:bg-card/80 md:-mx-5 md:border-0 md:bg-transparent md:px-5 md:py-5"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                          <point.icon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-forest/90">
                            {point.category}
                          </span>
                          <p className="text-lg font-semibold leading-snug text-foreground md:text-xl">
                            &ldquo;{point.quote}&rdquo;
                          </p>
                          <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text">
                            {point.cta}
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    </m.div>
                  ))}
                </m.div>
              </div>

              {/* Right column: Project proof card */}
              <div className="lg:col-span-6 lg:pt-8">
                <m.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-border/30"
                >
                  {/* Card accent */}
                  <div className="h-1 w-full bg-gradient-to-r from-primary via-primary to-forest" />

                  <div className="relative px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
                    {/* Content */}
                    <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                      Currently migrating{" "}
                      <span className="text-xl font-bold text-forest md:text-2xl">
                        3 ERP systems
                      </span>{" "}
                      into one governed Fabric Lakehouse for a{" "}
                      <span className="font-bold text-foreground">
                        PE-backed company
                      </span>{" "}
                      — ERP extraction, Medallion architecture, Purview
                      governance, and executive dashboards.
                    </p>

                    {/* Target badge */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
                      <span className="inline-flex items-center rounded-lg bg-forest px-5 py-3 text-base font-bold text-forest-foreground shadow-md">
                        Target: unified reporting in 10 weeks
                      </span>
                    </div>
                  </div>
                </m.article>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
