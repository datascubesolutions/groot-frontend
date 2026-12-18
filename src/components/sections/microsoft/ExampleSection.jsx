// @ts-nocheck
// src/components/sections/microsoft/ExampleSection.jsx
"use client";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "@/components/ui/AppLink";
import {
  BG_MINT,
  BTN_PRIMARY,
  BTN_SECONDARY,
  CONTAINER,
  EYEBROW,
  SECTION,
} from "./styles";

/**
 * Featured case study. Shows the page's own outcome metric
 * ("10 days → 3 days" is split into before / after)..
 */
export function ExampleSection({
  title = "Private Equity: 3 ERPs, 1 Truth",
  outcomeMetric,
  outcomeMetricLabel,
  context,
  reality,
  build,
  outcome,
  linkText,
  linkUrl,
  ctaText,
  ctaLink,
  ctaDescription = "Start with an assessment of where you are today and leave with a prioritized plan for what to fix first.",
}) {
  const [metricBefore, metricAfter] = (() => {
    const parts = String(outcomeMetric || "").split(/\s*(?:→|->)\s*/);
    return parts.length === 2 ? parts : [null, outcomeMetric];
  })();

  return (
    <section id="case-study" className={`${SECTION} ${BG_MINT} scroll-mt-20`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)] lg:grid-cols-12">
          {/* Story */}
          <div className="relative flex flex-col overflow-hidden bg-gradient-to-br from-[#0A1A33] via-[#0D2547] to-[#0B4F9C] p-8 text-white lg:col-span-5 lg:p-10 lg-short:p-7">
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-sky-300 lg-short:mb-2">
              Case study
            </p>
            <h2 className="mb-8 text-3xl font-semibold leading-[1.15] tracking-tight lg:text-[2.25rem] lg-short:mb-5 lg-short:text-[1.9rem]">
              {title}
            </h2>
            <dl className="mt-auto space-y-5 lg-short:space-y-4">
              {context && (
                <div>
                  <dt className="mb-1 text-[12px] font-semibold uppercase tracking-wider text-slate-400">
                    Context
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-slate-200 lg-short:text-[14px]">
                    {context}
                  </dd>
                </div>
              )}
              {reality && (
                <div>
                  <dt className="mb-1 text-[12px] font-semibold uppercase tracking-wider text-slate-400">
                    The challenge
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-slate-300 lg-short:text-[14px]">
                    {reality}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Results */}
          <div className="flex flex-col bg-white p-8 lg:col-span-7 lg:p-10 lg-short:p-7">
            {outcomeMetric && (
              <div className="mb-7 border-b border-slate-100 pb-7 lg-short:mb-5 lg-short:pb-5">
                <p className={EYEBROW}>{outcomeMetricLabel}</p>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  {metricBefore && (
                    <>
                      <span className="text-3xl font-semibold text-slate-500 line-through decoration-slate-300 decoration-2 lg:text-4xl lg-short:text-3xl">
                        {metricBefore}
                      </span>
                      <ArrowRight
                        className="h-6 w-6 text-slate-300 lg:-translate-y-1"
                        aria-hidden="true"
                      />
                    </>
                  )}
                  <span className="text-4xl font-semibold tracking-tight text-emerald-700 lg:text-5xl lg-short:text-4xl">
                    {metricAfter}
                  </span>
                </div>
              </div>
            )}

            {build && (
              <div className="mb-7 lg-short:mb-5">
                <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-slate-500">
                  What we built
                </p>
                <ul className="grid grid-cols-1 gap-x-6 gap-y-3 md:grid-cols-2">
                  {build.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[14px] leading-snug text-slate-700 lg-short:text-[13px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0067B8]"
                        strokeWidth={1.75}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto flex flex-col justify-between gap-5 border-t border-slate-100 pt-6 xl:flex-row xl:items-center lg-short:pt-4">
              {outcome && (
                <blockquote className="flex-1 border-l-2 border-emerald-600 pl-4 text-[15px] leading-relaxed text-slate-700 xl:pr-6 lg-short:text-[14px]">
                  {outcome}
                </blockquote>
              )}
              {linkUrl && (
                <Link href={linkUrl} className={`${BTN_SECONDARY} shrink-0`}>
                  {linkText}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mid-page conversion point: catch readers convinced by the story. */}
        {ctaLink && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#0067B8]/15 bg-gradient-to-r from-white via-white to-sky-50 p-6 shadow-[0_12px_32px_-18px_rgba(0,103,184,0.35)] sm:flex-row sm:items-center lg:px-8 lg-short:mt-4 lg-short:p-5">
            <div>
              <p className="text-lg font-semibold tracking-tight text-slate-900">
                Facing something similar?
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-700">
                {ctaDescription}
              </p>
            </div>
            <Link href={ctaLink} className={`${BTN_PRIMARY} shrink-0`}>
              {ctaText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
