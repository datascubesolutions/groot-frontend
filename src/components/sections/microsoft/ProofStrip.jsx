// @ts-nocheck
// src/components/sections/microsoft/ProofStrip.jsx
import { ArrowDown, TrendingUp } from "lucide-react";
import { CONTAINER } from "./styles";

/**
 * Slim proof band under the hero: surfaces the page's own case-study result
 * early, so visitors see evidence before scrolling six screens to find it.
 */
export function ProofStrip({ label, before, after, client }) {
  return (
    <section
      aria-label="Recent client result"
      className="w-full bg-gradient-to-r from-[#0A1A33] via-[#0D2F5E] to-[#0B4F9C] font-sans text-white"
    >
      <div
        className={`${CONTAINER} flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6`}
      >
        <div className="flex items-start gap-3 sm:items-center">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/30">
            <TrendingUp className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <p className="text-[15px] leading-snug text-slate-200">
            <span className="font-semibold text-white">{label}:</span>{" "}
            {before && (
              <>
                <span className="text-slate-300 line-through decoration-slate-400">
                  {before}
                </span>{" "}
                →{" "}
              </>
            )}
            <span className="text-[17px] font-bold text-emerald-300">
              {after}
            </span>
            {client && <span className="text-slate-300"> · {client}</span>}
          </p>
        </div>
        <a
          href="#case-study"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Read the case study
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
