// @ts-nocheck
"use client";

/*
 * Shared building blocks for the Microsoft product pages, matching the
 * Fabric / Power BI / Purview structure:
 *   ProductHero   — eyebrow pill → two-line headline (blue accent line) →
 *                   lead → two CTAs → trust row, with a code-built visual
 *   ProductBand   — six-item feature band under the hero
 *   BenefitPreview— renders a benefit preview from a small spec, so each
 *                   product supplies its six previews as data
 *   withVisuals   — attaches previews to BenefitsSection on the client
 */

import { Button } from "@/components/ui/Button";
import { m as motion } from "framer-motion";
import { ArrowRight, Check, Circle, Clock } from "lucide-react";
import Link from "next/link";
import { HERO_BTN_PRIMARY, HERO_BTN_SECONDARY } from "./styles";
import { HeroStack } from "./TechStackStrip";
import { RichLead } from "@/components/shared/RichLead";
import { BenefitsSection } from "./BenefitsSection";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/* ─── Hero ──────────────────────────────────────────────────────────────── */

export function ProductHero({
  eyebrow,
  logo,
  stack,
  srPrefix,
  title,
  lead,
  cta,
  secondary,
  trust,
  visual,
  glow = "bg-blue-100/50",
}) {
  return (
    <section className="relative flex w-full flex-col justify-center overflow-hidden bg-[#E7EDF4] bg-[linear-gradient(135deg,#E3EEFA_0%,#F3F7FC_45%,#E6EEFA_100%)] py-14 font-sans lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10 lg-short:py-6">
      <div
        className={`pointer-events-none absolute right-0 top-0 h-[700px] w-[700px] -translate-y-1/3 translate-x-1/4 rounded-full blur-3xl ${glow}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <motion.div
            initial={false}
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
            className="flex flex-col lg:col-span-6"
          >
            <motion.p
              variants={fadeIn}
              className="mb-5 inline-flex items-center gap-2 self-start rounded-full border border-blue-100 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0067B8] shadow-sm lg-short:mb-3"
            >
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo} alt="" className="h-4 w-4 object-contain" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-[#0067B8]" />
              )}
              {eyebrow}
            </motion.p>

            <motion.h1
              variants={fadeIn}
              className="mb-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-[#1d2d34] sm:text-[3.5rem] lg:text-[clamp(3rem,4.6vw,4.1rem)] lg-short:mb-4 lg-short:text-[3rem]"
            >
              {srPrefix && <span className="sr-only">{srPrefix}: </span>}
              {title[0]}
              <br />
              <span className="text-[#0067B8]">{title[1]}</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mb-8 max-w-[620px] text-[17px] leading-[1.6] text-[#1b2b36] sm:text-lg lg:text-[1.3rem] 2xl:text-[1.4rem] lg-short:mb-6 lg-short:text-[1.05rem]"
            >
              <RichLead>{lead}</RichLead>
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Button asChild className={HERO_BTN_PRIMARY}>
                <Link href={cta.href}>
                  {cta.label} <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              {secondary && (
                <Button
                  asChild
                  variant="outline"
                  className={HERO_BTN_SECONDARY}
                >
                  <a href={secondary.href}>{secondary.label}</a>
                </Button>
              )}
            </motion.div>

            <motion.ul
              variants={fadeIn}
              className="mt-10 grid max-w-2xl grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 lg-short:mt-7 lg-short:pt-5"
            >
              {trust.map(([Icon, text]) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0067B8]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="pt-0.5 text-[13px] font-semibold leading-snug text-slate-700">
                    {text}
                  </span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="hidden md:block lg:col-span-6"
          >
            <div className="mx-auto w-full max-w-[600px] px-6 py-6 lg:px-8">
              {visual}
            </div>
          </motion.div>
        </div>
        {stack && <HeroStack page={stack} />}
      </div>
    </section>
  );
}

/* Reusable pieces for hero visuals */

export function VisualCard({
  icon: Icon,
  iconClass = "bg-blue-50 text-[#0067B8] ring-blue-100",
  title,
  sub,
  badge,
  children,
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.25)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg ring-1 ${iconClass}`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[14px] font-semibold leading-tight text-slate-900">
              {title}
            </p>
            <p className="text-[11px] font-medium text-slate-500">{sub}</p>
          </div>
        </div>
        {badge}
      </div>
      <div className="p-5 lg-short:p-4">{children}</div>
    </div>
  );
}

export function FloatChip({ className = "", delay = 1.1, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`absolute hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[12px] font-semibold text-slate-800 shadow-lg md:flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ─── Band ──────────────────────────────────────────────────────────────── */

export function ProductBand({ id, label, items }) {
  return (
    <section
      aria-labelledby={id}
      className="border-y border-[#0067B8]/10 bg-gradient-to-r from-[#F4F8FD] via-white to-[#EEF5FC] py-8"
    >
      <div className="container mx-auto max-w-[1320px] px-6 sm:px-8">
        <h2
          id={id}
          className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#0067B8]"
        >
          {label}
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {items.map(([Icon, name]) => (
            <li
              key={name}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2.5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0067B8]/10 text-[#0067B8]">
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="text-[13px] font-semibold leading-tight text-slate-700">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Benefit previews from specs ──────────────────────────────────────── */

const STATE = {
  ok: { cls: "bg-emerald-50 text-emerald-700", icon: Check },
  warn: { cls: "bg-amber-50 text-amber-800", icon: Clock },
  off: { cls: "bg-slate-100 text-slate-600", icon: Circle },
  bad: { cls: "bg-rose-50 text-rose-700", icon: Circle },
};

function Chip({ state = "ok", children }) {
  const s = STATE[state] ?? STATE.ok;
  return (
    <span
      className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold ${s.cls}`}
    >
      {children}
    </span>
  );
}

/**
 * spec shapes:
 *  { kind: "rows",  icon, title, tag?, rows: [{ label, sub?, value?, state? }], note? }
 *  { kind: "tiles", icon, title, tag?, tiles: [{ label, value, sub? }], note? }
 *  { kind: "flow",  icon, title, tag?, steps: [{ label, state? }], note? }
 *  { kind: "code",  icon, title, tag?, lines: [string], note? }
 *  { kind: "chat",  icon, title, q, a, sources?: [string], note? }
 */
export function BenefitPreview({ spec }) {
  const Icon = spec.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full flex-col gap-3"
    >
      <div className="mb-1 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Icon className="h-4 w-4 text-[#0067B8]" /> {spec.title}
        </h3>
        {spec.tag && (
          <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 font-mono text-xs text-[#0067B8]">
            {spec.tag}
          </span>
        )}
      </div>

      {spec.kind === "rows" && (
        <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {spec.rows.map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 last:border-0 lg-short:py-1.5"
            >
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-slate-800">
                  {r.label}
                </p>
                {r.sub && (
                  <p className="truncate text-[11px] text-slate-500">{r.sub}</p>
                )}
              </div>
              {r.value && <Chip state={r.state}>{r.value}</Chip>}
            </div>
          ))}
        </div>
      )}

      {spec.kind === "tiles" && (
        <div className="grid flex-1 grid-cols-2 gap-3">
          {spec.tiles.map((t) => (
            <div
              key={t.label}
              className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {t.label}
              </p>
              <p className="mt-1 text-[18px] font-bold tabular-nums text-slate-900">
                {t.value}
              </p>
              {t.sub && <p className="text-[11px] text-slate-500">{t.sub}</p>}
            </div>
          ))}
        </div>
      )}

      {spec.kind === "flow" && (
        <div className="flex flex-1 items-center gap-1.5">
          {spec.steps.map((st, i) => (
            <div key={st.label} className="flex flex-1 items-center gap-1.5">
              <div
                className={`flex-1 rounded-lg border px-2 py-3 text-center text-[11px] font-semibold ${
                  st.state === "ok"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : st.state === "warn"
                      ? "border-amber-200 bg-amber-50 text-amber-900"
                      : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                {st.label}
              </div>
              {i < spec.steps.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              )}
            </div>
          ))}
        </div>
      )}

      {spec.kind === "code" && (
        <pre className="flex-1 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] p-4 font-mono text-[12px] leading-relaxed text-slate-200">
          {spec.lines.join("\n")}
        </pre>
      )}

      {spec.kind === "chat" && (
        <>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#0067B8] px-4 py-2.5 text-[13px] text-white">
            {spec.q}
          </div>
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate-700 shadow-sm">
            {spec.a}
            {spec.sources && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {spec.sources.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {spec.note && (
        <p className="flex items-center gap-2 text-[12px] font-semibold text-emerald-700">
          <Check className="h-4 w-4" /> {spec.note}
        </p>
      )}
    </motion.div>
  );
}

/** Builds a client-side BenefitsSection wrapper with previews attached by index. */
export function withVisuals(specs) {
  return function ProductBenefits({ benefits = [], ...props }) {
    return (
      <BenefitsSection
        {...props}
        benefits={benefits.map((b, i) => ({
          ...b,
          visual: specs[i] ? <BenefitPreview spec={specs[i]} /> : undefined,
        }))}
      />
    );
  };
}
