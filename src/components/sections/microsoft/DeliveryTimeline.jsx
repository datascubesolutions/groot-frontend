// @ts-nocheck
// src/components/sections/microsoft/DeliveryTimeline.jsx
"use client";
import { m as motion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { RichLead } from "@/components/shared/RichLead";
import { RichTitle } from "./RichTitle";
import { CONTAINER, SECTION } from "./styles";

/* Dark band: gives the page a strong mid-point and sets the roadmap apart. */
const GLASS =
  "rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm";

/**
 * Delivery roadmap — header + schedule card on top, phase cards in a row.
 * Duration and the schedule bars are derived from the phases ("Week 1-2", …).
 */
export function DeliveryTimeline({
  title = "From Chaos to Clarity in 10 Weeks",
  subtitle = "A proven path. No endless discovery. Real deliverables, every phase.",
  timeline = [],
}) {
  if (!timeline || timeline.length === 0) return null;

  const ranges = timeline.map((t) => {
    const m = String(t.phase || "").match(/(\d+)(?:\s*[-–]\s*(\d+))?/);
    const start = m ? Number(m[1]) : 1;
    const end = m && m[2] ? Number(m[2]) : start;
    return { start, end, title: t.title };
  });
  const totalWeeks = Math.max(...ranges.map((r) => r.end));
  const barTones = [
    "bg-gradient-to-r from-sky-400/60 to-sky-300/60",
    "bg-gradient-to-r from-sky-400/80 to-sky-300/80",
    "bg-gradient-to-r from-sky-500 to-sky-300",
    "bg-gradient-to-r from-[#1A7FD0] to-emerald-400",
  ];
  const cols =
    { 3: "xl:grid-cols-3", 4: "xl:grid-cols-4", 5: "xl:grid-cols-5" }[
      timeline.length
    ] ?? "xl:grid-cols-4";

  return (
    <section className={`${SECTION} overflow-hidden bg-[#0A1A33] text-white`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[#0067B8]/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div className={CONTAINER}>
        {/* Header row */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12 lg-short:mb-8">
          <div className="lg:col-span-7">
            <p className="mb-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-sky-300 before:h-[2px] before:w-5 before:rounded-full before:bg-gradient-to-r before:from-sky-300 before:to-emerald-300 before:content-[''] lg-short:mb-2">
              Roadmap
            </p>
            <h2 className="text-[1.625rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg-short:text-[2.1rem]">
              <RichTitle dark>{title}</RichTitle>
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-slate-200 lg:text-xl lg-short:mt-2 lg-short:text-[1.05rem]">
              <RichLead strongClass="font-bold text-white">{subtitle}</RichLead>
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-slate-200 lg-short:mt-3">
              <li className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-emerald-400"
                  strokeWidth={1.75}
                />{" "}
                Audit-ready infrastructure
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-emerald-400"
                  strokeWidth={1.75}
                />{" "}
                Full codebase ownership
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className={`${GLASS} p-5 lg:col-span-5 lg-short:p-4`}>
            <div className="mb-4 flex items-baseline justify-between gap-3 lg-short:mb-3">
              <p className="text-lg font-semibold text-white">
                {totalWeeks}-week execution
              </p>
              <span className="text-[12px] font-medium text-slate-400">
                Fixed scope guarantee
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {ranges.map((r, i) => (
                <div key={r.title} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 truncate text-[12px] text-slate-300">
                    {r.title}
                  </span>
                  <div
                    className="relative h-2 flex-1 rounded-full bg-white/10"
                    title={`Week ${r.start}–${r.end}`}
                  >
                    <div
                      className={`absolute inset-y-0 rounded-full ${barTones[Math.min(i, barTones.length - 1)]}`}
                      style={{
                        left: `${((r.start - 1) / totalWeeks) * 100}%`,
                        width: `${((r.end - r.start + 1) / totalWeeks) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between pl-[140px] text-xs tabular-nums text-slate-400">
              <span>Wk 1</span>
              <span>Wk {totalWeeks}</span>
            </div>
          </div>
        </div>

        {/* Phases */}
        <ol
          className={`relative grid grid-cols-1 gap-5 md:grid-cols-2 ${cols}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 right-5 top-5 hidden h-px bg-gradient-to-r from-sky-400/60 via-sky-300/40 to-emerald-400/60 xl:block"
          />
          {timeline.map((item, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="relative flex flex-col"
            >
              <div className="relative z-10 mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1A7FD0] to-[#0057A0] text-sm font-bold text-white shadow-[0_0_0_4px_#0A1A33,0_0_24px_rgba(56,189,248,0.45)]">
                  {idx + 1}
                </span>
                <span className="bg-[#0A1A33] pr-2 text-[13px] font-semibold text-sky-300">
                  {item.phase}
                </span>
              </div>
              <div
                className={`${GLASS} group flex flex-1 flex-col p-5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.07] motion-reduce:transform-none lg-short:p-4`}
              >
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-200 lg-short:mb-3 lg-short:text-[13px]">
                  {item.description}
                </p>
                {item.deliverable && (
                  <p className="mt-auto flex items-start gap-2 border-t border-white/10 pt-3 text-[13px] font-medium leading-snug text-emerald-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      strokeWidth={1.75}
                    />
                    {item.deliverable}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
