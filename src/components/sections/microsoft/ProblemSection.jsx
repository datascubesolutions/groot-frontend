// src/components/sections/microsoft/ProblemSection.jsx
// @ts-nocheck
"use client";
import { useState } from "react";
import {
  ArrowDown,
  Check,
  CheckCircle2,
  Database,
  Search,
  ShieldAlert,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { updateLeadContext } from "./leadContext";
import { RichTitle } from "./RichTitle";
import {
  BG_WARM,
  CARD,
  CARD_HOVER,
  CONTAINER,
  EYEBROW,
  H2,
  LEAD,
  SECTION,
} from "./styles";

const icons = [Search, Database, ShieldAlert];

/**
 * "The Challenge" — three problem cards, each with its solution.
 * Visitors can mark the problems that match their team ("That's us"); a
 * banner then reflects their picks back and points them to how we fix it.
 * Self-identifying with the pain is what turns a reader into a lead.
 */
export function ProblemSection({
  title = "When the Numbers Don't Line Up.",
  tagline = "Sound familiar?",
  bridgeText,
  problems = [],
  fixHref = "#case-study",
}) {
  const [picked, setPicked] = useState(() => new Set());
  if (!problems || problems.length === 0) return null;

  const toggle = (idx) => {
    const next = new Set(picked);
    const nowPicked = !next.has(idx);
    nowPicked ? next.add(idx) : next.delete(idx);
    setPicked(next);
    // Remember the picks so the contact forms can start from them.
    updateLeadContext({
      pains: [...next].sort().map((i) => problems[i].title),
    });
    trackEvent("ms_selfcheck_pick", {
      page_path: window.location.pathname,
      problem: problems[idx].title,
      picked: nowPicked,
      total_picked: next.size,
    });
  };
  const count = picked.size;

  return (
    <section className={`${SECTION} ${BG_WARM}`}>
      <div className={CONTAINER}>
        <div className="mx-auto mb-12 max-w-3xl text-center lg-short:mb-8">
          <p className={EYEBROW}>The challenge</p>
          <h2 className={H2}>
            <RichTitle>{title}</RichTitle>
          </h2>
          <p className={LEAD}>
            <span className="font-medium text-slate-800">{tagline}</span>{" "}
            {bridgeText}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {problems.map((problem, idx) => {
            const Icon = icons[idx % icons.length];
            const isPicked = picked.has(idx);
            return (
              <article
                key={idx}
                className={`${CARD} ${CARD_HOVER} group relative flex h-full flex-col overflow-hidden p-6 lg:p-7 lg-short:p-5 ${isPicked ? "!border-rose-300 ring-2 ring-rose-200" : ""}`}
              >
                {/* Accent bar: red (the pain) sweeping to green (the fix) on hover */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none ${isPicked ? "scale-x-100" : "scale-x-0"}`}
                />
                <div className="mb-5 flex items-center justify-between lg-short:mb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-50 to-orange-50 text-rose-600 ring-1 ring-rose-100">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span
                    className={`text-3xl font-bold tabular-nums transition-colors duration-300 group-hover:text-rose-200 ${isPicked ? "text-rose-300" : "text-slate-200"}`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mb-2.5 text-xl font-semibold tracking-tight text-slate-900">
                  {problem.title}
                </h3>
                <p className="mb-5 text-[15px] leading-relaxed text-slate-700 lg-short:mb-3 lg-short:text-[14px]">
                  {problem.description}
                </p>
                <button
                  type="button"
                  aria-pressed={isPicked}
                  onClick={() => toggle(idx)}
                  className={`mb-6 mt-auto inline-flex min-h-[40px] items-center gap-2 self-start rounded-full border px-4 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 lg-short:mb-4 ${
                    isPicked
                      ? "border-rose-500 bg-rose-500 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-700"
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded border ${isPicked ? "border-white bg-white text-rose-500" : "border-slate-400"}`}
                  >
                    {isPicked && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  {isPicked ? "That's us" : "Sounds like us?"}
                </button>
                {problem.outcome && (
                  <div className="-mx-6 -mb-6 flex items-start gap-2.5 border-t border-emerald-100 bg-emerald-50/60 px-6 py-4 lg:-mx-7 lg:-mb-7 lg:px-7 lg-short:-mx-5 lg-short:-mb-5 lg-short:px-5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      strokeWidth={1.75}
                    />
                    <p className="text-[14px] font-semibold leading-snug text-emerald-900">
                      {problem.outcome}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Reflect the visitor's picks back to them, then point to the fix. */}
        <div
          aria-live="polite"
          className={`mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border px-6 py-5 text-center transition-all duration-300 sm:flex-row sm:text-left lg-short:mt-5 lg-short:py-4 ${
            count
              ? "border-rose-200 bg-white shadow-[0_16px_40px_-20px_rgba(244,63,94,0.45)]"
              : "border-dashed border-slate-300 bg-white/50"
          }`}
        >
          {count ? (
            <>
              <p className="text-[16px] leading-snug text-slate-700">
                <span className="font-bold text-rose-600">
                  {count === problems.length
                    ? `All ${count} sound familiar.`
                    : `${count} of ${problems.length} sound familiar.`}
                </span>{" "}
                <span className="font-semibold text-slate-900">
                  Good news: every one of these is fixable.
                </span>
              </p>
              <a
                href={fixHref}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                See how we fix it
                <ArrowDown className="h-4 w-4" />
              </a>
            </>
          ) : (
            <p className="w-full text-[15px] text-slate-500 sm:text-center">
              Which of these sound like your team? Mark them above.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
