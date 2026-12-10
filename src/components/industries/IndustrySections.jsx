// @ts-nocheck
"use client";

/*
 * Industry detail page (light design, distinct from the service pages).
 *
 * Service pages: square, 2–3px borders, hard offset shadows, uppercase type.
 * Industry pages: white / warm off-white surfaces, rounded cards with soft
 * layered shadows, sentence-case editorial headings, and a per-industry
 * accent (industry.accent for fills, industry.accentDark for text/buttons).
 *
 * Each section fits one desktop viewport (min-h = 100vh − navbar) and
 * tightens on short screens via the `lg-short:` variant.
 *
 * Flow: Hero → What we solve → Use cases → Proof → Next steps
 */

import {
  getIndustry,
  INDUSTRIES,
  industryPath,
  RESULTS,
  SERVICES,
} from "@/lib/industries/data";
import { AnimatePresence, m as motion } from "@/lib/motion";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  ClipboardCheck,
  Cloud,
  Factory,
  FileBarChart,
  Gauge,
  HardHat,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LayoutDashboard,
  LineChart,
  MapPinned,
  Merge,
  PackageSearch,
  Percent,
  Route,
  SearchCheck,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
  Workflow,
} from "lucide-react";
import Link from "@/components/ui/AppLink";
import { useState } from "react";
import { RichLead } from "@/components/shared/RichLead";
import { IndustryVisual } from "./IndustryVisuals";

export const ICONS = {
  Activity,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Cloud,
  Factory,
  FileBarChart,
  Gauge,
  HardHat,
  HeartPulse,
  Landmark,
  Layers,
  LayoutDashboard,
  LineChart,
  MapPinned,
  Merge,
  PackageSearch,
  Percent,
  Route,
  SearchCheck,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
  Workflow,
};

const pad2 = (n) => String(n).padStart(2, "0");
/** Hex colour + 2-digit alpha, e.g. tint("#f59e0b", "26") → ~15% opacity. */
export const tint = (hex, alpha) => `${hex}${alpha}`;
const contactHref = (industry) => `/contact?industry=${industry.contact}`;

const TONES = {
  white: "bg-white",
  soft: "bg-[#f7f8f6]",
};

/**
 * Page section. `hero` fills the first screen on desktop; body sections use
 * one consistent vertical rhythm instead of stretching to the viewport.
 * tone: "white" | "soft" | "tint" (tint = soft wash of the accent colour).
 */
export function Screen({
  tone = "white",
  accent,
  id,
  hero = false,
  className = "",
  children,
}) {
  return (
    <section
      id={id}
      style={
        tone === "tint"
          ? {
              background: `linear-gradient(180deg, ${tint(accent, "14")}, ${tint(accent, "08")})`,
            }
          : undefined
      }
      className={`relative flex scroll-mt-20 flex-col justify-center overflow-hidden text-slate-900 ${hero ? "py-16 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-12 lg-short:py-7" : "py-16 md:py-20 lg:py-24"} ${TONES[tone] ?? ""} ${className}`}
    >
      {children}
    </section>
  );
}

export function Container({ children, className = "" }) {
  return (
    <div
      className={`relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, color }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 lg-short:mb-3">
      <span className="h-1.5 w-6 rounded-full" style={{ background: color }} />
      {children}
    </p>
  );
}

export function Heading({ children, className = "" }) {
  return (
    <h2
      className={`text-[2rem] font-bold leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-[2.5rem] lg:text-[clamp(2.25rem,3.3vw,3.15rem)] lg-short:text-[2.15rem] ${className}`}
    >
      {children}
    </h2>
  );
}

/** Soft accent glow + faint dot grid. */
export function Glow({ accent, side = "right" }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div
        className={`pointer-events-none absolute -top-40 h-[560px] w-[560px] rounded-full opacity-[0.22] blur-[110px] ${side === "right" ? "-right-32" : "-left-32"}`}
        style={{ background: accent }}
      />
    </>
  );
}

/* ───────────────────────────── 1. Hero ───────────────────────────── */

function IndustryHero({ industry, index }) {
  const { accent: a, accentDark: d } = industry;
  return (
    <Screen
      hero
      tone="white"
      className="pt-6 lg:justify-start lg:pt-5 lg-short:pt-3"
    >
      <Glow accent={a} />
      <Container className="lg:flex lg:flex-1 lg:flex-col">
        <nav aria-label="Breadcrumb" className="mb-8 lg:mb-6 lg-short:mb-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded px-1 transition-colors hover:text-slate-900"
              >
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            </li>
            <li>
              <Link
                href="/industries"
                className="rounded px-1 transition-colors hover:text-slate-900"
              >
                Industries
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            </li>
            <li aria-current="page" className="px-1 font-medium text-slate-900">
              {industry.name}
            </li>
          </ol>
        </nav>

        {/* Breadcrumb stays under the navbar; the content centres in the rest */}
        <div className="lg:my-auto">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur lg-short:mb-4">
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-bold text-white"
                  style={{ background: d }}
                >
                  {pad2(index + 1)} / {pad2(INDUSTRIES.length)}
                </span>
                Industry focus
              </p>
              <h1 className="mb-6 text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-slate-900 sm:text-[3.25rem] lg:text-[clamp(2.75rem,4.4vw,4.5rem)] lg-short:mb-4 lg-short:text-[3rem]">
                {industry.hero.title[0]}
                <br />
                <span style={{ color: d }}>{industry.hero.title[1]}</span>
              </h1>
              <p className="mb-8 max-w-[620px] text-[17px] leading-[1.6] text-[#1b2b36] sm:text-lg lg:text-[1.3rem] 2xl:text-[1.4rem] lg-short:mb-6 lg-short:text-[1.05rem]">
                <RichLead emphasis="first">
                  {industry.hero.description}
                </RichLead>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={contactHref(industry)}
                  className="group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: d, boxShadow: `0 12px 28px -12px ${d}` }}
                >
                  {industry.hero.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#solve"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-500 hover:text-slate-900"
                >
                  What we solve <ArrowDown className="h-4 w-4" />
                </a>
              </div>
              <ul className="mt-10 hidden flex-wrap gap-2 sm:flex lg-short:mt-6">
                {industry.capabilities.map((c) => {
                  const Icon = ICONS[c.icon] ?? Layers;
                  return (
                    <li
                      key={c.title}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm"
                    >
                      <Icon className="h-3.5 w-3.5" style={{ color: d }} />
                      {c.title}
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative lg:col-span-6"
            >
              <div
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-60 blur-2xl"
                style={{ background: tint(a, "33") }}
              />
              <IndustryVisual
                variant={industry.visual}
                accent={a}
                accentDark={d}
              />
            </motion.div>
          </div>
        </div>
      </Container>
    </Screen>
  );
}

/* ───────────────────────── 2. What we solve ───────────────────────── */

function WhatWeSolve({ industry }) {
  const { accent: a, accentDark: d } = industry;
  return (
    <Screen tone="soft" id="solve">
      <Container>
        <div className="mb-10 grid grid-cols-1 gap-6 lg:mb-12 lg:grid-cols-12 lg:items-end lg-short:mb-7">
          <div className="lg:col-span-7">
            <Eyebrow color={d}>What we solve</Eyebrow>
            <Heading>{industry.capabilitiesTitle}</Heading>
          </div>
          <p className="text-[17px] leading-[1.6] text-slate-700 lg:col-span-5 lg:text-xl lg-short:text-[1.05rem]">
            <RichLead>{industry.summary}</RichLead>
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {industry.capabilities.map((c, i) => {
            const Icon = ICONS[c.icon] ?? Layers;
            return (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_24px_-12px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_rgba(15,23,42,0.3)] lg:p-8 lg-short:p-6"
              >
                <div className="mb-7 flex items-center justify-between lg-short:mb-5">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: tint(a, "1f") }}
                  >
                    <Icon className="h-5 w-5" style={{ color: d }} />
                  </span>
                  <span className="text-sm font-semibold text-slate-500">
                    {pad2(i + 1)}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-bold leading-snug tracking-tight text-slate-900 lg:text-[1.35rem]">
                  {c.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-700 lg-short:text-[14px]">
                  {c.desc}
                </p>
                <span
                  className="absolute inset-x-8 bottom-0 h-[3px] origin-left scale-x-0 rounded-full transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: a }}
                />
              </motion.article>
            );
          })}
        </div>
      </Container>
    </Screen>
  );
}

/* ───────────────────────── 3. Use cases ───────────────────────── */

function UseCases({ industry }) {
  if (!industry.useCases?.length) return null;
  const { accent: a, accentDark: d } = industry;
  return (
    <Screen tone="tint" accent={a}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Eyebrow color={d}>Core use cases</Eyebrow>
            <Heading>Where the value shows up.</Heading>
            <Link
              href={contactHref(industry)}
              className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-slate-700 transition-colors hover:text-slate-900 lg-short:mt-5"
            >
              Talk through your use case
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-white"
                style={{ background: d }}
              >
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8">
            {industry.useCases.map((u, i) => (
              <motion.article
                key={u.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col overflow-hidden rounded-3xl bg-white/90 p-7 shadow-[0_20px_45px_-28px_rgba(15,23,42,0.35)] ring-1 ring-white backdrop-blur lg:p-8 lg-short:p-6"
              >
                <span
                  className="mb-6 text-[3.25rem] font-bold leading-none tracking-tighter lg-short:mb-4 lg-short:text-[2.6rem]"
                  // accentDark at ~75% keeps the soft look but clears 3:1
                  // for large text (the light accent at 53% was ~1.5–2:1).
                  style={{ color: tint(d, "bf") }}
                >
                  {pad2(i + 1)}
                </span>
                <h3 className="mb-3 text-xl font-bold leading-snug tracking-tight text-slate-900 lg:text-2xl">
                  {u.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-700 lg-short:text-[14px]">
                  {u.desc}
                </p>
                {u.metric && (
                  <span
                    className="mt-6 inline-flex items-center gap-2 self-start rounded-full px-3 py-1.5 text-xs font-semibold lg-short:mt-4"
                    style={{ background: tint(a, "1f"), color: d }}
                  >
                    <TrendingUp className="h-3.5 w-3.5" /> {u.metric}
                  </span>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </Screen>
  );
}

/* ───────────────────────────── 4. Proof ───────────────────────────── */

function CaseStory({ industry, studies }) {
  const { accent: a, accentDark: d } = industry;
  const [active, setActive] = useState(0);
  const s = studies[active];
  return (
    <Screen tone="white">
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg-short:mb-5">
          <div>
            <Eyebrow color={d}>Proof, not promises</Eyebrow>
            <Heading>Real results in {industry.short}.</Heading>
          </div>
          {studies.length > 1 && (
            <div
              role="tablist"
              aria-label="Case studies"
              className="flex flex-wrap gap-1 rounded-2xl bg-slate-100 p-1 sm:rounded-full"
            >
              {studies.map((st, i) => (
                <button
                  key={st.title}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    i === active
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {st.tabLabel}
                </button>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={active}
            role={studies.length > 1 ? "tabpanel" : undefined}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-40px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/80 lg:grid-cols-12"
          >
            <div
              className="relative flex flex-col justify-between gap-8 overflow-hidden p-7 sm:p-9 lg:col-span-4 lg-short:gap-5 lg-short:p-7"
              style={{ background: tint(a, "14") }}
            >
              <div
                className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full opacity-40 blur-3xl"
                style={{ background: a }}
              />
              <span className="relative text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
                The outcome
              </span>
              <div className="relative flex flex-col gap-6 lg-short:gap-4">
                {s.stats.map((st) => (
                  <div key={st.label}>
                    <div
                      className="text-[3.25rem] font-bold leading-none tracking-[-0.04em] xl:text-[4.25rem] lg-short:text-[3rem]"
                      style={{ color: d }}
                    >
                      {st.value}
                    </div>
                    <div className="mt-2 text-[15px] font-medium text-slate-700">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
              {s.href ? (
                <Link
                  href={s.href}
                  className="group relative inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
                >
                  Via {s.linkLabel}{" "}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ) : (
                <span className="relative text-[15px] text-slate-700">
                  {industry.name}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-6 p-7 sm:p-9 lg:col-span-8 lg:p-10 lg-short:gap-4 lg-short:p-7">
              <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 lg:text-[1.75rem] lg-short:text-[1.5rem]">
                {s.title}
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg-short:gap-4">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                    The situation
                  </p>
                  <p className="text-[15px] leading-relaxed text-slate-700 lg-short:text-[14px]">
                    {s.situation}
                  </p>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                    What we built
                  </p>
                  <ul className="flex flex-col gap-2.5 lg-short:gap-2">
                    {s.solution.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] leading-snug text-slate-800 lg-short:text-sm"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                          style={{ background: d }}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 lg-short:pt-4">
                <p className="text-[15px] text-slate-700">
                  Facing something similar in {industry.name}?
                </p>
                <Link
                  href={contactHref(industry)}
                  className="group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
                  style={{ background: d }}
                >
                  Talk it through
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </Container>
    </Screen>
  );
}

/** Compact result card (shared with the hub). */
export function ResultCard({ result, showIndustry = false }) {
  const ind = INDUSTRIES.find((i) => i.slug === result.industry);
  const a = ind?.accent ?? "#10b981";
  const d = ind?.accentDark ?? "#047857";
  return (
    <article className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_24px_-12px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_rgba(15,23,42,0.3)] lg-short:p-4">
      <div className="mb-3 flex items-start justify-between gap-3 lg-short:mb-2">
        <span
          className="text-[2.25rem] font-bold leading-none tracking-[-0.04em] lg-short:text-[2rem]"
          style={{ color: d }}
        >
          {result.impact}
        </span>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-slate-900" />
      </div>
      <h3 className="mb-2 text-base font-bold leading-snug text-slate-900">
        {result.title}
      </h3>
      <p className="mb-4 line-clamp-2 text-[15px] leading-relaxed text-slate-700 lg-short:mb-3">
        {result.description}
      </p>
      <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-3">
        <span
          className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
          style={{ background: tint(a, "1f"), color: d }}
        >
          {showIndustry && ind ? ind.short : result.code}
        </span>
        <span className="truncate text-xs font-medium text-slate-600">
          {result.client}
        </span>
      </div>
    </article>
  );
}

function ResultsGrid({ industry, results }) {
  return (
    <Screen tone="white">
      <Container>
        <Eyebrow color={industry.accentDark}>Proof, not promises</Eyebrow>
        <Heading className="mb-10 lg-short:mb-6">
          Outcomes in {industry.short}.
        </Heading>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <ResultCard key={r.code} result={r} />
          ))}
        </div>
      </Container>
    </Screen>
  );
}

/* ─────────────────────────── 5. Next steps ─────────────────────────── */

function NextSteps({ industry }) {
  const { accent: a, accentDark: d } = industry;
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);
  return (
    <Screen tone="soft">
      <Container>
        {/* CTA panel */}
        <div className="relative mb-8 overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_40px_80px_-40px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/80 sm:p-10 lg:mb-6 lg:p-10 lg-short:mb-4 lg-short:p-7">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{ background: a }}
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow color={d}>Next step</Eyebrow>
              <Heading className="mb-4">{industry.cta.title}</Heading>
              <p className="text-[17px] leading-[1.6] text-slate-700 lg:text-xl lg-short:text-[1.05rem]">
                <RichLead>{industry.cta.text}</RichLead>
              </p>
            </div>
            <Link
              href={contactHref(industry)}
              className="group inline-flex h-14 shrink-0 items-center gap-3 self-start rounded-full px-8 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 lg:self-auto"
              style={{ background: d, boxShadow: `0 14px 30px -14px ${d}` }}
            >
              {industry.cta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
              How we deliver it
            </p>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {industry.services.map((key) => {
                const sv = SERVICES[key];
                return (
                  <li key={key}>
                    <Link
                      href={sv.href}
                      className="group flex items-center justify-between gap-4 py-3 lg-short:py-1.5"
                    >
                      <span>
                        <span className="block text-base font-semibold text-slate-900">
                          {sv.label}
                        </span>
                        <span className="mt-0.5 block text-[15px] text-slate-700">
                          {sv.desc}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-900" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
                Other industries
              </p>
              <Link
                href="/industries"
                className="text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {others.map((o) => {
                const Icon = ICONS[o.icon] ?? Layers;
                return (
                  <Link
                    key={o.slug}
                    href={industryPath(o.slug)}
                    className="group flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 ring-1 ring-slate-200/80 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-16px_rgba(15,23,42,0.4)] lg-short:py-2"
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: tint(o.accent, "1f") }}
                    >
                      <Icon
                        className="h-4 w-4"
                        style={{ color: o.accentDark }}
                      />
                    </span>
                    <span className="flex-1 text-sm font-medium text-slate-800">
                      {o.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-slate-700" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Screen>
  );
}

/* ───────────────────────────── Page ───────────────────────────── */

export function IndustryPage({ slug }) {
  const industry = getIndustry(slug);
  if (!industry) return null;
  const index = INDUSTRIES.findIndex((i) => i.slug === slug);

  // Case studies come from service pages: label them by the service.
  const studies = industry.caseStudies.map((s) => {
    const service = Object.values(SERVICES).find((x) => x.href === s.href);
    return {
      ...s,
      linkLabel: service?.label,
      tabLabel: service ? service.label : "Fleet Telematics",
    };
  });
  const results = RESULTS.filter((r) => r.industry === slug);

  return (
    <div className="relative overflow-x-hidden bg-white pt-16 md:pt-20">
      <IndustryHero industry={industry} index={index} />
      <WhatWeSolve industry={industry} />
      <UseCases industry={industry} />
      {studies.length > 0 ? (
        <CaseStory industry={industry} studies={studies} />
      ) : (
        results.length > 0 && (
          <ResultsGrid industry={industry} results={results} />
        )
      )}
      <NextSteps industry={industry} />
    </div>
  );
}
