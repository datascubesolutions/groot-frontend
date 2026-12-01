// @ts-nocheck
"use client";

import {
  ArrowRight,
  Database,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

/*
 * Case-study "bento" used by the Define-Your-Roadmap service pages.
 *
 * Sized to fit one viewport on desktop. On lg+ it is a 12-column grid in two
 * rows whose cells size to their content:
 *   row 1: Situation (5) | Findings  (7)
 *   row 2: Solution  (7) | Outcome   (5)
 * The section uses min-h (never a fixed height), so on very short screens it
 * grows and scrolls instead of clipping text. `lg-short:` (tailwind.config.js)
 * tightens spacing on desktop-width screens that are <= 760px tall.
 */

const CELL =
  "relative p-6 lg:px-5 lg:py-4 xl:px-6 xl:py-5 lg-short:py-3 flex flex-col overflow-hidden";
const WATERMARK =
  "absolute right-0 bottom-0 text-[7rem] lg:text-[8rem] font-black leading-none tracking-tighter text-slate-50 pointer-events-none select-none translate-x-3 translate-y-5";

function CellHeading({
  icon: Icon,
  iconClass,
  barClass,
  dark = false,
  children,
  className = "",
}) {
  return (
    <div className={`relative z-10 flex items-center gap-2.5 ${className}`}>
      <Icon className={`h-5 w-5 shrink-0 ${iconClass}`} strokeWidth={2} />
      <h4
        className={`text-lg font-black uppercase tracking-tight ${dark ? "text-white" : "text-[#1b2b36]"}`}
      >
        {children}
      </h4>
      <span className={`ml-1 h-[3px] w-8 ${barClass}`} />
    </div>
  );
}

/**
 * @param {object} props
 * @param {import("react").ReactNode} props.title - Headline (may contain <br/>).
 * @param {{label: string, href: string}} props.industry - Industry pill link.
 * @param {{title?: string, text: string, callout?: import("react").ReactNode}} props.situation
 * @param {{title: string, items: {label: string, text: string}[]}} props.findings
 * @param {{title: string, text: string, tags?: string[]}} props.solution
 * @param {{title?: string, stats: {value: string, label: string}[], text: string}} props.outcome
 */
export default function CaseStudyBento({
  title,
  industry,
  situation,
  findings,
  solution,
  outcome,
}) {
  return (
    <section className="relative flex flex-col justify-center border-t-2 border-b-2 border-foreground bg-background py-10 lg:py-5 lg-short:py-3 lg:min-h-[calc(var(--fit-vh)-80px)] overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 flex flex-col w-full px-4 xl:px-8 2xl:px-12 max-w-[1536px] mx-auto">
        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-[3px] border-emerald-600 pb-3 mb-4 lg-short:pb-2 lg-short:mb-3">
          <h3 className="text-[1.75rem] sm:text-4xl lg:text-[2rem] xl:text-[2.25rem] lg-short:text-[1.75rem] font-black uppercase leading-[0.95] tracking-tighter text-[#1b2b36]">
            {title}
          </h3>
          {industry && (
            <div className="shrink-0">
              <Link
                href={industry.href}
                className="group inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#1b2b36] hover:bg-emerald-600 hover:text-white transition-all bg-emerald-100 px-5 py-2.5 rounded-full border-2 border-emerald-600 shadow-[2px_2px_0_0_#1b2b36] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0_0_#1b2b36]"
              >
                {industry.label}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>

        {/* ── Grid ── */}
        <div className="border-[3px] border-foreground p-[2px] bg-foreground shadow-[10px_10px_0px_0px_rgba(16,185,129,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[2px]">
            {/* ── Cell 1: Situation ── */}
            <div
              className={`${CELL} bg-card justify-between gap-3 lg-short:gap-2 lg:col-span-5`}
            >
              <div className={WATERMARK}>01</div>
              <div className="relative z-10">
                <CellHeading
                  icon={Database}
                  iconClass="text-emerald-600"
                  barClass="bg-emerald-500"
                  className="mb-2.5"
                >
                  {situation.title ?? "The Situation"}
                </CellHeading>
                <p className="text-sm xl:text-[15px] font-semibold leading-relaxed text-slate-700">
                  {situation.text}
                </p>
              </div>
              {situation.callout && (
                <div className="relative z-10 border-l-4 border-emerald-500 pl-4 bg-emerald-50/70 py-2 pr-4">
                  <p className="text-[13px] xl:text-sm font-bold text-slate-700 leading-relaxed">
                    {situation.callout}
                  </p>
                </div>
              )}
            </div>

            {/* ── Cell 2: Findings ── */}
            <div className={`${CELL} bg-card lg:col-span-7`}>
              <div className={WATERMARK}>02</div>
              <CellHeading
                icon={Search}
                iconClass="text-blue-600"
                barClass="bg-blue-500"
                className="mb-2.5"
              >
                {findings.title}
              </CellHeading>
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
                {findings.items.map(({ label, text }) => (
                  <div
                    key={label}
                    className="bg-slate-50 px-3.5 py-2.5 lg-short:py-2 rounded-lg border border-slate-200 shadow-sm flex flex-col"
                  >
                    <strong className="text-blue-700 uppercase text-[10px] tracking-widest block mb-1">
                      {label}
                    </strong>
                    <span className="text-[13px] xl:text-sm font-bold text-slate-800 leading-snug">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Cell 3: Solution (dark) ── */}
            <div
              className={`${CELL} bg-[#0A2518] justify-between gap-3 lg-short:gap-2 lg:col-span-7`}
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_70%)] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.06),transparent_70%)] pointer-events-none" />
              <CellHeading
                icon={ShieldCheck}
                iconClass="text-emerald-400"
                barClass="bg-emerald-500"
                dark
              >
                {solution.title}
              </CellHeading>
              <blockquote className="relative z-10">
                <p className="text-[15px] xl:text-base font-bold leading-relaxed text-white border-l-4 border-emerald-400 pl-5">
                  {solution.text}
                </p>
              </blockquote>
              {solution.tags?.length > 0 && (
                <div className="relative z-10 flex flex-wrap gap-2">
                  {solution.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-black uppercase tracking-widest border border-emerald-500/40 text-emerald-300 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* ── Cell 4: Outcome ── */}
            <div
              className={`${CELL} bg-card justify-between gap-3 lg-short:gap-2 lg:col-span-5`}
            >
              <div className={WATERMARK}>04</div>
              <CellHeading
                icon={TrendingUp}
                iconClass="text-violet-600"
                barClass="bg-violet-500"
              >
                {outcome.title ?? "The Outcome"}
              </CellHeading>
              <div className="relative z-10 flex items-center gap-8 xl:gap-12">
                {outcome.stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-8 xl:gap-12"
                  >
                    {i > 0 && (
                      <div className="w-[2px] h-12 bg-slate-200 shrink-0" />
                    )}
                    <div className="flex flex-col">
                      <span className="text-[2.75rem] xl:text-[3.25rem] lg-short:text-[2.5rem] font-black text-violet-600 leading-none tracking-tighter">
                        {stat.value}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-1.5">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="relative z-10 border-t border-slate-200 pt-3">
                <p className="text-sm xl:text-[15px] font-semibold leading-relaxed text-slate-700">
                  {outcome.text}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
