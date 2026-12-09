// @ts-nocheck
"use client";

/*
 * Shared section components for service sub-pages.
 *
 * These reproduce the visual language of the Define-Your-Roadmap pages
 * (maturity-assessment / enterprise-data-strategy): navy #1b2b36 type, mint
 * #e6f0eb hero, emerald accents, 2-3px foreground borders and offset shadows.
 * Use them so every service page follows the same theme and flow:
 *   ServiceHero → ServiceProblem → ServiceDeliverables → ServiceProcess →
 *   ServiceCaseStudies → ServiceFAQ → NextStepsSection (CTA)
 *
 * Every section uses min-h (never a fixed height) so content can't be clipped.
 */

import { Button } from "@/components/ui/Button";
import { AnimatePresence, m as motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  FileCheck,
  FileQuestion,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const GRID_BG =
  "absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]";
const DIAGONAL_BG = {
  backgroundImage:
    "repeating-linear-gradient(45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px), repeating-linear-gradient(-45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px)",
};

// Full literal class strings so Tailwind can see them.
const ACCENTS = {
  rose: {
    border: "border-rose-500",
    text: "text-rose-500",
    ghost: "text-rose-500/10",
  },
  amber: {
    border: "border-amber-500",
    text: "text-amber-500",
    ghost: "text-amber-500/10",
  },
  indigo: {
    border: "border-indigo-500",
    text: "text-indigo-500",
    ghost: "text-indigo-500/10",
  },
  forest: {
    border: "border-forest",
    text: "text-forest",
    ghost: "text-forest/10",
    bar: "group-hover/panel:bg-forest",
  },
  cyan: {
    border: "border-cyan-500",
    text: "text-cyan-500",
    ghost: "text-cyan-500/10",
    bar: "group-hover/panel:bg-cyan-500",
  },
  blue: {
    border: "border-blue-500",
    text: "text-blue-500",
    ghost: "text-blue-500/10",
    bar: "group-hover/panel:bg-blue-500",
  },
  violet: {
    border: "border-indigo-500",
    text: "text-indigo-500",
    ghost: "text-indigo-500/10",
    bar: "group-hover/panel:bg-indigo-500",
  },
};
const PROBLEM_ACCENTS = ["rose", "amber", "indigo"];
const DELIVERABLE_ACCENTS = ["forest", "cyan", "blue", "amber"];
const PROCESS_ACCENTS = ["forest", "cyan", "blue", "violet"];
const pad2 = (n) => String(n).padStart(2, "0");

/* ───────────────────────────── Hero ───────────────────────────── */

export function ServiceHero({
  eyebrow,
  title,
  description,
  cta,
  image,
  visual,
  watermarks = ["ANALYZE", "DECIDE"],
}) {
  return (
    <section className="relative flex w-full flex-col border-b border-t border-border lg:min-h-[calc(var(--fit-vh)-80px)]">
      <div className="relative flex w-full flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Left: content */}
        <div className="relative z-10 flex min-h-[55vh] w-full flex-col justify-center overflow-hidden bg-[#e6f0eb] lg:min-h-0 lg:w-1/2">
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-40"
            style={DIAGONAL_BG}
          />
          <div className="pointer-events-none absolute -left-10 top-10 z-0 select-none overflow-hidden opacity-[0.04]">
            <span
              aria-hidden="true"
              className="whitespace-nowrap text-[10rem] font-bold leading-[1.1] text-[#1b2b36] lg:text-[14rem]"
            >
              {watermarks[0]}
            </span>
          </div>
          <div className="pointer-events-none absolute bottom-10 right-0 z-0 select-none overflow-hidden opacity-[0.04]">
            <span
              aria-hidden="true"
              className="whitespace-nowrap text-[10rem] font-bold leading-[1.1] text-[#1b2b36] lg:text-[14rem]"
            >
              {watermarks[1]}
            </span>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[850px] px-5 py-8 sm:px-6 lg:ml-auto lg:mr-0 lg:py-12 lg:pl-10 lg:pr-10 xl:pl-16 lg-short:py-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="relative z-10"
            >
              <motion.div
                variants={fadeIn}
                className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1b2b36] sm:text-sm lg:mb-6 lg:text-[15px] lg-short:mb-4"
              >
                <div className="h-3 w-3 bg-[#A8D5BA]" />
                {eyebrow}
              </motion.div>
              <motion.h1
                variants={fadeIn}
                className="mb-6 text-[2rem] font-bold leading-[1.1] tracking-tight text-[#1b2b36] sm:text-[3rem] lg:mb-5 lg:text-[clamp(2.5rem,min(4.4vw,calc(var(--fit-vh)*0.074)),4.5rem)] lg-short:mb-4"
              >
                {title}
              </motion.h1>
              <motion.p
                variants={fadeIn}
                className="mb-8 max-w-[650px] text-base leading-relaxed text-[#1b2b36] sm:text-lg lg:mb-7 lg:text-[clamp(1.05rem,min(1.6vw,calc(var(--fit-vh)*0.027)),1.5rem)] lg:leading-[1.6] lg-short:mb-5"
              >
                {description}
              </motion.p>
              <motion.div variants={fadeIn}>
                <Button
                  asChild
                  className="h-12 rounded-full border-none bg-forest px-8 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-forest/90 hover:shadow-lg sm:px-10 lg:h-14 lg:text-base"
                >
                  <Link href={cta.href}>
                    {cta.label} <ChevronRight className="ml-3 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Right: illustration (`visual`) or framed image */}
        <div className="relative z-0 flex min-h-[45vw] w-full items-center justify-center overflow-hidden bg-[#f8f9fa] sm:min-h-[40vw] lg:min-h-0 lg:w-1/2">
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-50"
            style={DIAGONAL_BG}
          />
          <div className="z-10 mx-auto w-full max-w-[850px] px-5 py-6 sm:px-6 lg:ml-0 lg:mr-auto lg:py-12 lg:pl-0 lg:pr-10 xl:pr-16 lg-short:py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={`relative w-full ${visual ? "" : "mx-auto lg:max-w-[min(100%,calc((var(--fit-vh)-210px)*1.25))] lg-short:max-w-[min(100%,calc((var(--fit-vh)-160px)*1.25))]"}`}
            >
              {visual ?? (
                <div className="relative w-full border-[2px] border-border bg-white p-2 lg:p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-[2px] border-border bg-muted/20 lg:aspect-[5/4]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      priority
                      sizes="(min-width: 960px) 45vw, 100vw"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Problem ─────────────────────────── */

export function ServiceProblem({
  eyebrow = "What we see in the field",
  title,
  intro,
  cards,
}) {
  return (
    <section className="relative z-30 flex flex-col justify-center overflow-hidden border-t border-border bg-muted/20 py-10 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="container relative z-10 mx-auto max-w-[1536px] px-4 xl:px-8 2xl:px-12">
        <div className="mb-8 border-l-8 border-emerald-600 bg-card p-6 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] md:w-3/4 lg:mb-10 lg:w-2/3 lg:p-8 xl:w-[60%]">
          <h2 className="mb-3 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-emerald-700 lg:text-sm">
            <span className="h-1 w-12 bg-emerald-600" />
            {eyebrow}
          </h2>
          <h3 className="text-[2.25rem] font-bold leading-[1.1] tracking-tight text-foreground md:text-[2.75rem] lg:text-[3.25rem]">
            {title}
          </h3>
          {intro && (
            <p className="mt-3 max-w-2xl text-sm font-medium text-slate-700 lg:text-[15px]">
              {intro}
            </p>
          )}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3 lg:gap-8 xl:gap-12">
          {cards.map((card, i) => {
            const a = ACCENTS[PROBLEM_ACCENTS[i % 3]];
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
                className={`group relative flex flex-col overflow-hidden border-t ${a.border} bg-card p-6 shadow-xl transition-transform hover:-translate-y-2 xl:p-8 ${i === 1 ? "lg:mt-8" : i === 2 ? "lg:mt-16" : ""}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-4 top-4 select-none text-[5rem] font-bold leading-none ${a.ghost}`}
                >
                  {pad2(i + 1)}
                </div>
                <Icon
                  className={`relative z-10 mb-5 h-10 w-10 lg:h-12 lg:w-12 ${a.text}`}
                />
                <h4 className="relative z-10 mb-3 text-xl font-bold leading-[1] tracking-tight text-slate-900 lg:text-2xl">
                  {card.title}
                </h4>
                <p className="relative z-10 text-[13px] font-semibold leading-relaxed text-slate-600 lg:text-sm">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Deliverables ───────────────────────── */

export function ServiceDeliverables({
  title = "What we deliver.",
  intro,
  items,
}) {
  const lgCols =
    { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[
      items.length
    ] ?? "lg:grid-cols-4";
  return (
    <section className="relative flex flex-col justify-center border-b border-t border-border bg-muted/20 py-10 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="container relative z-10 mx-auto max-w-[1536px] px-4 xl:px-8 2xl:px-12">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-forest pb-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="mb-3 inline-block border border-forest/30 bg-forest/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-forest lg:text-sm">
              [ DELIVERABLES ]
            </h2>
            <h3 className="text-2xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem]">
              {title}
            </h3>
          </div>
          {intro && (
            <p className="max-w-sm border-l border-forest bg-background/50 p-4 pl-5 text-sm font-bold leading-relaxed text-slate-700 backdrop-blur-sm lg:text-base">
              {intro}
            </p>
          )}
        </div>

        <div
          className={`grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] md:grid-cols-2 ${lgCols}`}
        >
          {items.map((item, i) => {
            const last = i === items.length - 1;
            const a = ACCENTS[DELIVERABLE_ACCENTS[i % 4]];
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className={`group relative flex min-h-[260px] flex-col overflow-hidden p-5 lg:min-h-[380px] lg:p-6 ${last ? "bg-foreground text-background" : "bg-card"}`}
              >
                {last && (
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.25),transparent_60%)] opacity-50 transition-opacity duration-700 group-hover:opacity-100" />
                )}
                <div className="relative z-10 mb-8 flex items-start justify-between">
                  <Icon
                    className={`h-10 w-10 lg:h-12 lg:w-12 ${last ? "text-mint" : a.text}`}
                    strokeWidth={1.5}
                  />
                  <span
                    aria-hidden="true"
                    className={`text-[3rem] font-bold leading-none tracking-tighter lg:text-[4rem] ${last ? "text-background/10" : "text-foreground/5"}`}
                  >
                    D-{pad2(i + 1)}
                  </span>
                </div>
                <div className="relative z-10 mt-auto flex flex-col">
                  <h4
                    className={`mb-4 break-words text-[1.15rem] font-bold leading-[1.1] tracking-tight lg:text-[1.25rem] ${last ? "text-background" : "text-slate-900"}`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`text-sm font-semibold leading-relaxed ${last ? "text-background/80" : "text-slate-600"}`}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Process ─────────────────────────── */

export function ServiceProcess({
  title = "Our process",
  summary,
  summaryHighlight,
  steps,
}) {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden border-b border-t border-border bg-background py-12 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-12">
      <div className="container relative z-10 mx-auto flex max-w-7xl flex-col px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-center md:gap-10">
          <h3 className="mb-0 text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-forest">
            {title}
          </h3>
          {summary && (
            <p className="rounded-2xl max-w-sm border border-forest/40 bg-forest/15 p-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-900 md:text-right">
              {summary}{" "}
              {summaryHighlight && (
                <span className="text-forest">{summaryHighlight}</span>
              )}
            </p>
          )}
        </div>

        <div className="relative flex flex-col gap-0 border border-border bg-muted/20 lg:flex-row">
          {steps.map((step, i) => {
            const a = ACCENTS[PROCESS_ACCENTS[i % 4]];
            const num = pad2(i + 1);
            return (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="group/panel relative flex h-auto flex-1 flex-col overflow-hidden border-b border-l border-foreground/30 bg-card shadow-sm transition-all duration-500 hover:z-10 hover:-translate-y-2 hover:translate-x-2 hover:border-border hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] lg:min-h-[280px] lg:flex-row lg:border-b-0 lg:border-l-0 lg:border-t"
              >
                <div
                  className={`flex min-w-[64px] items-center justify-between border-r border-border/50 bg-muted/40 p-4 transition-colors duration-500 group-hover/panel:text-white lg:flex-col lg:p-5 ${a.bar}`}
                >
                  <span className="text-3xl font-bold text-foreground/55 transition-colors group-hover/panel:text-white lg:text-4xl">
                    {num}
                  </span>
                  <div className="mt-auto whitespace-nowrap text-sm font-bold uppercase tracking-[0.4em] text-foreground/70 transition-colors [writing-mode:horizontal-tb] group-hover/panel:text-white lg:rotate-180 lg:[writing-mode:vertical-rl]">
                    {step.week}
                  </div>
                </div>
                <div className="relative z-10 flex flex-1 flex-col p-5 transition-transform duration-500 group-hover/panel:-translate-y-2 md:p-6 lg:p-8">
                  <h4 className="mb-4 pr-2 text-lg font-bold leading-[1] tracking-tight text-slate-900 lg:text-xl">
                    {step.title}
                  </h4>
                  <p className="mt-auto text-[0.85rem] font-semibold leading-relaxed text-slate-700 lg:text-sm">
                    {step.desc}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-6 select-none text-[8rem] font-bold leading-[0.7] text-foreground/5 transition-all duration-700 group-hover/panel:scale-110 lg:text-[10rem]"
                >
                  {num}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Case studies ───────────────────────── */

/*
 * Editorial "before → after" case study.
 *   Left  (dark): industry link + oversized result stats.
 *   Right (light): headline as a pull quote, then Before (situation) → After
 *   (what we built) joined by an arrow.
 * Several studies are shown one at a time behind tabs, so each gets the full
 * width instead of being squeezed side by side.
 */
function CaseStudyPanel({ study, index }) {
  return (
    <div className="rounded-2xl grid grid-cols-1 overflow-hidden border border-border bg-foreground shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] lg:grid-cols-12">
      {/* Results */}
      <div className="relative flex flex-col gap-8 overflow-hidden bg-[#0A2518] p-7 text-white sm:p-9 lg:col-span-4 lg:p-10 lg-short:gap-5 lg-short:p-7">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-4 select-none text-[11rem] font-bold leading-none tracking-tighter text-white/[0.04]">
          {pad2(index + 1)}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400">
            Results
          </span>
          {study.href ? (
            <Link
              href={study.href}
              className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-200 transition-colors hover:bg-emerald-400 hover:text-[#0A2518]"
            >
              {study.linkLabel ?? study.industry}
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <span className="inline-flex items-center rounded-full border border-emerald-400/30 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-200/80">
              {study.linkLabel ?? study.industry}
            </span>
          )}
        </div>

        <div className="relative z-10 my-auto flex flex-col divide-y divide-white/10">
          {study.stats.map((stat) => (
            <div
              key={stat.label}
              className="py-5 first:pt-0 last:pb-0 lg-short:py-3"
            >
              <div className="border-l border-emerald-400 pl-5">
                <div className="text-[3.5rem] font-bold leading-[0.9] tracking-tighter text-white sm:text-[4.25rem] xl:text-[5rem] lg-short:text-[3.5rem]">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-200/80">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <div className="relative flex flex-col gap-7 bg-card p-7 sm:p-9 lg:col-span-8 lg:p-10 lg-short:gap-5 lg-short:p-7">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1 -top-8 select-none text-[6rem] leading-none text-emerald-500/20"
          >
            &ldquo;
          </span>
          <h4 className="relative text-2xl font-bold leading-[1.05] tracking-tight text-[#1b2b36] sm:text-[1.75rem] xl:text-[2.1rem] lg-short:text-[1.6rem]">
            {study.title}
          </h4>
        </div>

        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
          {/* Before */}
          <div className="rounded-2xl flex flex-col border border-foreground/80 bg-rose-50/60 p-5 xl:p-6">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-rose-700">
              <span className="h-2 w-2 bg-rose-500" /> Before
            </span>
            <p className="text-[15px] font-semibold leading-relaxed text-slate-700 xl:text-base">
              {study.situation}
            </p>
          </div>

          {/* Connector */}
          <div className="flex items-center justify-center">
            <div className="flex h-11 w-11 rotate-90 items-center justify-center rounded-full border border-border bg-emerald-400 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] md:rotate-0">
              <ArrowRight className="h-5 w-5 text-[#0A2518]" strokeWidth={3} />
            </div>
          </div>

          {/* After */}
          <div className="rounded-2xl flex flex-col border border-foreground/80 bg-emerald-50/70 p-5 xl:p-6">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
              <span className="h-2 w-2 bg-emerald-500" /> What We Built
            </span>
            <ol className="flex flex-col gap-3">
              {study.solution.map((item, i) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#1b2b36] text-xs font-bold text-white">
                    {pad2(i + 1)}
                  </span>
                  <span className="text-[15px] font-bold leading-snug text-slate-800 xl:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceCaseStudies({ title = "Real results.", studies }) {
  const [active, setActive] = useState(0);
  const many = studies.length > 1;
  const study = studies[active];

  return (
    <section className="relative flex flex-col justify-center overflow-hidden border-b border-t border-border bg-background py-14 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-12 lg-short:py-6">
      <div className={GRID_BG} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col px-4 sm:px-6 xl:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:mb-10 lg:flex-row lg:items-end lg-short:mb-5">
          <div>
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-emerald-700 lg:text-sm">
              <span className="h-1 w-10 bg-emerald-600" />
              {many ? "Real Examples" : "Real Example"}
            </p>
            <h3 className="text-[2.5rem] font-bold leading-[1.1] tracking-tight text-[#1b2b36] sm:text-[3.25rem] lg:text-[4rem] lg-short:text-[3rem]">
              {title}
            </h3>
          </div>

          {many && (
            <div
              role="tablist"
              aria-label="Case studies"
              className="flex flex-wrap gap-3"
            >
              {studies.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.title}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className={`group flex items-center gap-3 border-2 border-foreground px-4 py-3 text-left transition-all ${
                      on
                        ? "bg-[#1b2b36] text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
                        : "bg-card text-[#1b2b36] hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)]"
                    }`}
                  >
                    <span
                      className={`text-2xl font-bold leading-none ${on ? "text-emerald-400" : "text-foreground/55"}`}
                    >
                      {pad2(i + 1)}
                    </span>
                    <span className="text-xs font-bold uppercase leading-tight tracking-widest">
                      {s.tabLabel ?? s.industry}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role={many ? "tabpanel" : undefined}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <CaseStudyPanel study={study} index={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ───────────────────────────── FAQ ───────────────────────────── */

function FAQItem({ q, a, index }) {
  return (
    <details className="rounded-2xl group relative cursor-pointer overflow-hidden border border-border bg-card shadow-none transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex select-none items-center justify-between gap-3 p-5 md:p-8">
        <div className="flex items-center gap-6">
          <span
            aria-hidden="true"
            className="hidden text-5xl font-bold text-rose-500 sm:block"
          >
            {pad2(index + 1)}
          </span>
          <span className="text-base font-bold leading-[1.25] tracking-normal text-slate-900 sm:text-xl md:text-2xl">
            {q}
          </span>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-transparent text-foreground transition-all duration-300 group-open:bg-rose-600 group-open:text-white md:h-12 md:w-12">
          <ChevronRight className="h-5 w-5 transition-transform duration-300 group-open:rotate-90 md:h-6 md:w-6" />
        </div>
      </summary>
      <div className="relative z-10 border-t border-border bg-foreground p-6 text-base font-semibold leading-relaxed text-white duration-300 animate-in fade-in slide-in-from-top-4 md:p-8 md:text-lg">
        <div className="absolute left-8 top-0 -translate-y-1/2 bg-rose-600 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
          Answer
        </div>
        <p className="border-l border-rose-600 pl-5">{a}</p>
      </div>
    </details>
  );
}

export function ServiceFAQ({ description, faqs }) {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden border-b border-t border-border bg-muted/20 py-12 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-16">
      <div className={GRID_BG} />
      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-16">
          <div className="relative md:col-span-5 lg:col-span-4">
            <div className="z-10 pr-4 lg:sticky lg:top-32 lg:pr-8">
              <div className="rounded-2xl mb-6 inline-flex items-center gap-2 border border-rose-500 bg-white/50 px-3 py-1.5 backdrop-blur-sm">
                <FileQuestion
                  size={16}
                  className="text-rose-500"
                  strokeWidth={2}
                />
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-rose-700">
                  Clarification
                </span>
              </div>
              <h2 className="text-[2.5rem] font-bold leading-[1] tracking-tight text-slate-900 sm:text-[3rem] md:text-[4rem] lg:text-[4.5rem]">
                Know
                <br />
                <span className="text-rose-500">Before</span>
                <br />
                You Go
              </h2>
              <div className="mb-8 mt-6 h-0.5 w-16 bg-rose-500" />
              <p className="mb-8 max-w-[85%] text-base font-medium leading-relaxed text-slate-600">
                {description}
              </p>
              <div className="rounded-2xl relative w-full border border-border bg-card shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-transform hover:-translate-y-1 sm:w-[95%]">
                <div className="absolute bottom-0 left-0 top-0 w-2 bg-rose-500" />
                <div className="flex items-center gap-5 p-5 pl-8 sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-rose-500 bg-rose-50">
                    <FileCheck
                      className="h-6 w-6 text-rose-600"
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="mb-1 text-lg font-bold uppercase tracking-widest text-slate-900">
                      {faqs.length} Key Questions
                    </h3>
                    <p className="text-sm font-bold text-slate-600">
                      Everything you need to know before we begin.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 lg:col-span-8">
            <div className="flex flex-col gap-6 pt-4 lg:pt-12">
              {faqs.map((f, i) => (
                <FAQItem key={f.q} index={i} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
