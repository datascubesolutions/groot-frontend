// src/components/sections/microsoft/TechStackStrip.jsx
// @ts-nocheck
import { CONTAINER } from "./styles";
import { LOGOS, PAGE_STACK } from "./logos";

/**
 * Slim logo band under the hero: the Microsoft platform plus the related
 * technologies this service works with. Real product marks make the page
 * read as specialist and authentic at a glance.
 */
export function TechStackStrip({ page }) {
  const keys = PAGE_STACK[page] || [];
  if (!keys.length) return null;
  const ms = LOGOS.microsoft;

  return (
    <section
      aria-label="Technologies we work with"
      className="w-full border-b border-slate-200/70 bg-white font-sans"
    >
      <div
        className={`${CONTAINER} flex flex-col items-center gap-4 py-5 lg:flex-row lg:gap-6`}
      >
        <div className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ms.src} alt="Microsoft" className="h-5 w-auto" />
          <span className="h-5 w-px bg-slate-300" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Our stack
          </span>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
          {keys.map((k) => {
            const l = LOGOS[k];
            return (
              <li
                key={k}
                className="flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/60 px-3 transition-colors hover:border-[#0067B8]/30 hover:bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.src}
                  alt={l.wordmark ? l.name : ""}
                  className={`${l.wordmark ? "h-4 w-auto" : "h-5 w-5 object-contain"} ${l.invert ? "invert" : ""}`}
                />
                {!l.wordmark && (
                  <span className="whitespace-nowrap text-[13px] font-semibold text-slate-700">
                    {l.name}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/**
 * Logo row at the bottom of the hero, so the stack is visible on first load.
 * Logos are spread across the full content width (not bunched left) and sized
 * to read clearly next to the headline.
 */
export function HeroStack({ page }) {
  const keys = PAGE_STACK[page] || [];
  if (!keys.length) return null;
  const ms = LOGOS.microsoft;

  return (
    <div
      aria-label="Technologies we work with"
      className="mt-8 flex flex-col items-center gap-4 border-t border-slate-300/60 pt-6 lg:flex-row lg:gap-6 2xl:gap-8 lg-short:mt-4 lg-short:pt-4"
    >
      <div className="flex shrink-0 items-center gap-3.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ms.src} alt="Microsoft" className="h-6 w-auto" />
        <span
          className="hidden h-6 w-px bg-slate-300 2xl:block"
          aria-hidden="true"
        />
        <span className="hidden text-[12px] font-bold uppercase tracking-[0.16em] text-slate-500 2xl:inline">
          Our stack
        </span>
      </div>
      <ul className="flex flex-1 flex-wrap items-center justify-center gap-2 lg:justify-between 2xl:gap-2.5">
        {keys.map((k) => {
          const l = LOGOS[k];
          return (
            <li
              key={k}
              className="flex h-10 items-center gap-2 rounded-xl border border-slate-200/90 bg-white/85 shadow-[0_1px_2px_rgba(15,23,42,0.05),0_6px_16px_-10px_rgba(15,23,42,0.18)] px-3 backdrop-blur transition-[transform,border-color,box-shadow] duration-200 2xl:h-11 2xl:gap-2.5 2xl:px-4 hover:-translate-y-0.5 hover:border-[#0067B8]/30 hover:shadow-[0_10px_22px_-12px_rgba(0,103,184,0.35)] motion-reduce:transform-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={l.src}
                alt={l.wordmark ? l.name : ""}
                className={`${l.wordmark ? "h-5 w-auto 2xl:h-6" : "h-5 w-5 object-contain 2xl:h-6 2xl:w-6"} ${l.invert ? "invert" : ""}`}
              />
              {!l.wordmark && (
                <span className="whitespace-nowrap text-[13px] font-semibold text-slate-800 2xl:text-[14px]">
                  {l.name}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
