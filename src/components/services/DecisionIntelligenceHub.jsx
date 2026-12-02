// @ts-nocheck
"use client";

/*
 * /services/decision-intelligence — a richer take on the shared ServiceHub
 * template. Same visual language (3px borders, hard shadows, uppercase black
 * headings, emerald accents, navy dark sections) and the same hub content,
 * but sections size to their content instead of stretching to a full
 * viewport, and the page carries proof from the three sub-services:
 *
 *   Hero + results strip → Problem (+ conflicting-numbers panel)
 *   → Service explorer (tabs) → Approach (dark) → Results → Fit → CTA (dark)
 *
 * All copy comes from src/lib/services/hubs.js and the sub-pages.
 */

import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Home,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  DatasetCatalogVisual,
  ExecDashboardVisual,
  ExecMobileVisual,
  MeasureDefinitionVisual,
} from "./ServiceVisuals";

const NAVY = "#1b2b36";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const SECTION = "relative py-16 lg:py-24";
const CONTAINER =
  "container relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const EYEBROW =
  "mb-3 inline-block border border-emerald-600/30 bg-emerald-600/10 px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.3em] text-emerald-700";
const H2 =
  "text-[2rem] font-black uppercase leading-[0.92] tracking-tighter text-foreground sm:text-[2.5rem] lg:text-[clamp(2.25rem,3.2vw,3rem)]";
const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center gap-2 border-[3px] border-foreground bg-foreground px-6 text-xs font-black uppercase tracking-[0.15em] text-background shadow-[5px_5px_0_0_hsl(var(--emerald-600))] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none sm:text-[13px]";
const SECONDARY_BTN =
  "inline-flex h-12 items-center justify-center border-[3px] border-foreground bg-transparent px-6 text-xs font-black uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground/5 sm:text-[13px]";
const GRID_BG =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.05)_1px,transparent_1px)] bg-[size:28px_28px]";

const LAYER_VISUALS = {
  execMobile: ExecMobileVisual,
  measure: MeasureDefinitionVisual,
  catalog: DatasetCatalogVisual,
};

const pad2 = (n) => String(n).padStart(2, "0");

function Reveal({ children, className, delay = 0, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeIn}
      transition={{ delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────────── */

function Hero({ hub }) {
  const { hero, proof = [] } = hub;
  return (
    <section className="relative pb-16 pt-6 lg:pb-20 lg:pt-5">
      <div className={CONTAINER}>
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            </li>
            <li>
              <Link href="/services" className="hover:text-foreground">
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            </li>
            <li aria-current="page" className="font-medium text-foreground">
              {hub.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 overflow-hidden border-[3px] border-foreground bg-card shadow-[12px_12px_0_0_hsl(var(--emerald-600)/0.15)] lg:grid-cols-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12"
          >
            <motion.p
              variants={fadeIn}
              className="mb-5 inline-flex items-center gap-2 self-start border-2 border-foreground px-3 py-1 text-[11px] font-black uppercase tracking-widest"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {hero.eyebrow}
            </motion.p>
            <motion.h1
              variants={fadeIn}
              className="mb-5 text-[2.4rem] font-black uppercase leading-[0.9] tracking-tighter text-foreground sm:text-[3.25rem] lg:text-[clamp(2.75rem,4.2vw,4.25rem)]"
            >
              <span className="block text-emerald-600">{hero.title[0]}</span>
              {hero.title[1]}
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="mb-7 max-w-xl border-l-4 border-emerald-600 pl-5 text-base font-semibold leading-relaxed text-muted-foreground lg:text-lg"
            >
              {hero.lead}
            </motion.p>
            <motion.div
              variants={fadeIn}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Link href={hub.contact} className={PRIMARY_BTN}>
                {hero.cta} <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className={SECONDARY_BTN}>
                {hero.secondary ?? "Talk to Our Team"}
              </Link>
            </motion.div>
          </motion.div>

          <div className="relative hidden items-center justify-center border-foreground bg-muted/40 p-8 md:flex lg:col-span-6 lg:border-l-[3px]">
            <div className={GRID_BG} />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[520px]"
            >
              <ExecDashboardVisual />
            </motion.div>
          </div>

          {/* Results strip: one headline number per sub-service */}
          {proof.length > 0 && (
            <dl className="grid grid-cols-1 border-t-[3px] border-foreground sm:grid-cols-3 lg:col-span-12">
              {proof.map((p, i) => (
                <div
                  key={p.service}
                  className={`flex items-center gap-4 bg-background px-6 py-5 ${
                    i > 0
                      ? "border-t-[3px] border-foreground sm:border-l-[3px] sm:border-t-0"
                      : ""
                  }`}
                >
                  <dd className="shrink-0 text-[2rem] font-black leading-none tracking-tight text-emerald-600">
                    {p.stats[0].value}
                  </dd>
                  <dt className="text-[11px] font-black uppercase leading-snug tracking-widest text-muted-foreground">
                    {p.stats[0].label}
                    <span className="mt-0.5 block font-bold normal-case tracking-normal text-foreground/70">
                      {p.service}
                    </span>
                  </dt>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Problem ──────────────────────────────────────────────────────────── */

/** Same question, two "correct" answers — the semantic-modeling problem. */
function ConflictingNumbersPanel() {
  const rows = [
    ["Sales", "$10.2M", "Includes pending orders · order date"],
    ["Finance", "$9.8M", "Excludes returns · invoice date"],
  ];
  return (
    <div
      aria-hidden="true"
      className="border-[3px] border-foreground bg-background shadow-[8px_8px_0_0_hsl(var(--foreground)/0.08)]"
    >
      <div
        className="flex items-center justify-between border-b-[3px] border-foreground px-4 py-2.5 text-white"
        style={{ background: NAVY }}
      >
        <span className="text-[10px] font-black uppercase tracking-[0.25em]">
          Board meeting · Q3 revenue
        </span>
        <span className="text-[10px] font-black uppercase tracking-widest text-rose-300">
          Mismatch
        </span>
      </div>
      <div className="divide-y-2 divide-foreground/10">
        {rows.map(([dept, value, note]) => (
          <div
            key={dept}
            className="flex items-center justify-between gap-4 px-4 py-4"
          >
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                {dept} dashboard
              </p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">
                {note}
              </p>
            </div>
            <p className="text-[1.75rem] font-black leading-none tracking-tight text-foreground">
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-2 border-t-[3px] border-foreground bg-rose-50 px-4 py-3">
        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
        <p className="text-sm font-bold leading-snug text-rose-900">
          Neither is wrong — but which goes in the deck?
        </p>
      </div>
    </div>
  );
}

function Situation({ hub }) {
  const { eyebrow, title, intro, cards } = hub.situation;
  return (
    <section className={`${SECTION} border-y-[3px] border-foreground bg-card`}>
      <div className={CONTAINER}>
        <div className="mb-10 grid grid-cols-1 gap-6 border-b-[3px] border-foreground pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className={EYEBROW}>{eyebrow}</span>
            <h2 className={H2}>{title}</h2>
          </div>
          <p className="text-[15px] font-semibold leading-relaxed text-muted-foreground lg:col-span-5 lg:text-base">
            {intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {cards.map((c, i) => (
              <Reveal
                key={c.title}
                as="article"
                delay={i * 0.08}
                className="relative border-[3px] border-foreground bg-background p-6 shadow-[8px_8px_0_0_hsl(var(--foreground)/0.08)] lg:p-7"
              >
                <span className="absolute right-4 top-4 text-[11px] font-black uppercase tracking-widest text-emerald-700">
                  {pad2(i + 1)}
                </span>
                <h3 className="mb-3 pr-8 text-xl font-black uppercase leading-[1.05] tracking-tight text-foreground">
                  {c.title}
                </h3>
                <p className="text-[15px] font-semibold leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="flex flex-col justify-center lg:col-span-5">
            <ConflictingNumbersPanel />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── What's included: service explorer ────────────────────────────────── */

function Offerings({ hub }) {
  const { title, intro, items } = hub.offerings;
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const reduce = useReducedMotion();
  const item = items[active];
  const Visual = LAYER_VISUALS[item.visual];

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className={`${SECTION} bg-background`}>
      <div className={CONTAINER}>
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className={EYEBROW}>What&apos;s included</span>
          <h2 className={H2}>{title}</h2>
          {intro && (
            <p className="mt-3 text-[15px] font-semibold text-muted-foreground lg:text-base">
              {intro}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 border-[3px] border-foreground bg-card shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)] lg:grid-cols-12">
          {/* Tab list: the three services as stacked layers */}
          <div
            role="tablist"
            aria-label="Decision Intelligence services"
            aria-orientation="vertical"
            className="grid grid-cols-1 border-b-[3px] border-foreground sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:border-b-0 lg:border-r-[3px]"
          >
            {items.map((it, i) => {
              const on = i === active;
              return (
                <button
                  key={it.title}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`di-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`di-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onKeyDown}
                  className={`group relative flex flex-1 flex-col items-start gap-1 px-6 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 lg:py-7 ${
                    i > 0
                      ? "border-t-[3px] border-foreground sm:border-l-[3px] sm:border-t-0 lg:border-l-0 lg:border-t-[3px]"
                      : ""
                  } ${on ? "text-white" : "bg-card hover:bg-muted/60"}`}
                  style={on ? { background: NAVY } : undefined}
                >
                  <span
                    className={`text-[10px] font-black uppercase tracking-[0.3em] ${
                      on ? "text-emerald-400" : "text-emerald-700"
                    }`}
                  >
                    {it.code} · {it.layer}
                  </span>
                  <span className="text-lg font-black uppercase leading-tight tracking-tight lg:text-xl">
                    {it.title}
                  </span>
                  <span
                    className={`hidden text-sm font-semibold leading-snug lg:block ${
                      on ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    {it.desc}
                  </span>
                  {on && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[4px] w-full bg-emerald-500 lg:bottom-auto lg:top-0 lg:h-full lg:w-[6px]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id={`di-panel-${active}`}
            aria-labelledby={`di-tab-${active}`}
            className="relative lg:col-span-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:p-10 xl:grid-cols-2 xl:gap-10"
              >
                <div className="flex flex-col">
                  <h3 className="mb-2 text-2xl font-black uppercase leading-none tracking-tight lg:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mb-6 text-[15px] font-semibold leading-relaxed text-muted-foreground lg:hidden">
                    {item.desc}
                  </p>
                  <p className="mb-3 mt-2 hidden font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground lg:block">
                    What you get
                  </p>
                  <ul className="mb-8 space-y-3">
                    {item.deliverables?.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-3 text-[15px] font-bold leading-snug text-foreground"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-foreground bg-emerald-500 text-white">
                          <CheckCircle2 className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  {item.href && (
                    <Link
                      href={item.href}
                      className={`${PRIMARY_BTN} mt-auto self-start`}
                    >
                      Explore {item.title} <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
                {Visual && (
                  <div className="relative hidden items-center justify-center overflow-hidden border-[3px] border-foreground bg-muted/40 p-6 sm:flex">
                    <div className={GRID_BG} />
                    <div className="relative flex w-full justify-center">
                      <Visual />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Approach (dark) ──────────────────────────────────────────────────── */

function Approach({ hub }) {
  const { title, steps } = hub.approach;
  return (
    <section
      className={`${SECTION} border-y-[3px] border-foreground text-white`}
      style={{ background: NAVY }}
    >
      <div className={CONTAINER}>
        <div className="mb-10 border-b-[3px] border-white/80 pb-6">
          <span className="mb-3 block text-[11px] font-black uppercase tracking-[0.3em] text-emerald-400">
            Our approach
          </span>
          <h2 className="text-[2rem] font-black uppercase leading-[0.92] tracking-tighter sm:text-[2.5rem] lg:text-[clamp(2.25rem,3.2vw,3rem)]">
            {title}
          </h2>
        </div>
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              as="li"
              delay={i * 0.1}
              className="group relative flex flex-col border-[3px] border-white/20 bg-white/[0.03] p-6 transition-colors hover:border-emerald-400/60 lg:p-8"
            >
              <span className="mb-6 text-[3.5rem] font-black leading-none tracking-tighter text-emerald-400/70 transition-colors group-hover:text-emerald-400">
                {pad2(i + 1)}
              </span>
              <h3 className="mb-3 text-xl font-black uppercase leading-tight tracking-tight">
                {s.title}
              </h3>
              <p className="text-[15px] font-medium leading-relaxed text-white/75">
                {s.desc}
              </p>
              {i < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-[19px] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 border-[3px] border-white/20 bg-emerald-500 p-1 text-white md:block"
                  style={{ borderColor: NAVY }}
                />
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── Results ──────────────────────────────────────────────────────────── */

function Proof({ hub }) {
  const { proof } = hub;
  if (!proof?.length) return null;
  return (
    <section className={`${SECTION} bg-background`}>
      <div className={CONTAINER}>
        <div className="mb-10 flex flex-col justify-between gap-4 border-b-[3px] border-foreground pb-6 lg:flex-row lg:items-end">
          <div>
            <span className={EYEBROW}>Proven impact</span>
            <h2 className={H2}>Real results.</h2>
          </div>
          <Link
            href="/industries#our-work"
            className="inline-flex items-center text-xs font-black uppercase tracking-[0.2em] text-foreground hover:text-emerald-700"
          >
            See all results <ChevronRight className="ml-1.5 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {proof.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <Link
                href={p.href}
                className="group flex h-full flex-col border-[3px] border-foreground bg-card shadow-[8px_8px_0_0_hsl(var(--emerald-600)/0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_hsl(var(--emerald-600)/0.3)]"
              >
                <div className="flex items-center justify-between border-b-[3px] border-foreground bg-muted/40 px-5 py-2.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-700">
                    {p.industry}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                </div>
                <dl className="grid grid-cols-2 border-b-[3px] border-foreground">
                  {p.stats.map((s, j) => (
                    <div
                      key={s.label}
                      // justify-end on a reversed column pins values to the
                      // top so they line up when one label wraps.
                      className={`flex flex-col-reverse justify-end p-5 ${
                        j > 0 ? "border-l-[3px] border-foreground" : ""
                      }`}
                    >
                      <dt className="mt-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        {s.label}
                      </dt>
                      <dd className="text-[2rem] font-black leading-none tracking-tight text-emerald-600">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-4 text-[15px] font-bold leading-snug text-foreground">
                    {p.title}
                  </p>
                  <span className="mt-auto text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {p.service}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Fit ──────────────────────────────────────────────────────────────── */

function Fit({ hub }) {
  const { title, bullets, quoteCard } = hub.fit;
  return (
    <section className={`${SECTION} border-t-[3px] border-foreground bg-card`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className={`${EYEBROW} self-start`}>Who this is for</span>
            <h2 className={`${H2} mb-8`}>{title}</h2>
            <ul className="space-y-3">
              {bullets.map((b, i) => (
                <Reveal
                  key={b}
                  as="li"
                  delay={i * 0.06}
                  className="flex items-start gap-4 border-[3px] border-foreground bg-background p-4 text-[15px] font-bold leading-snug text-foreground shadow-[5px_5px_0_0_hsl(var(--emerald-600)/0.15)]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-foreground bg-emerald-500 text-white">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="pt-0.5">{b}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          {quoteCard && (
            <div className="relative flex flex-col justify-center border-[3px] border-foreground bg-background p-6 shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)] md:p-10 lg:col-span-6">
              <span className="absolute right-0 top-0 border-b-[3px] border-l-[3px] border-foreground bg-emerald-600/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-700">
                Starting point
              </span>
              <span
                aria-hidden="true"
                className="mb-2 mt-4 block text-[5rem] font-black leading-[0.6] text-emerald-500"
              >
                &ldquo;
              </span>
              <p className="mb-4 text-[1.6rem] font-black uppercase leading-[1.05] tracking-tight text-foreground lg:text-[2rem]">
                {quoteCard.quote}
              </p>
              <p className="mb-8 text-[15px] font-semibold text-muted-foreground">
                {quoteCard.text}
              </p>
              <Link
                href={quoteCard.href}
                className={`${PRIMARY_BTN} self-start`}
              >
                {quoteCard.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA (dark) ───────────────────────────────────────────────────────── */

function CTA({ hub }) {
  return (
    <section
      className="border-t-[6px] border-emerald-600 py-20 text-white lg:py-24"
      style={{ background: NAVY }}
    >
      <div className="container mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-5 text-[2.25rem] font-black uppercase leading-[0.92] tracking-tighter sm:text-[3rem] lg:text-[3.5rem]">
          {hub.cta.title}
        </h2>
        <p className="mx-auto mb-9 max-w-2xl text-lg font-semibold leading-relaxed text-white/75">
          {hub.cta.text}
        </p>
        <Link
          href={hub.contact}
          className="inline-flex h-14 items-center justify-center gap-2 border-[3px] border-white px-8 text-xs font-black uppercase tracking-[0.2em] text-white shadow-[6px_6px_0_0_hsl(var(--emerald-600))] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-white hover:text-[#1b2b36] hover:shadow-none sm:text-sm"
        >
          {hub.cta.label} <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

export function DecisionIntelligenceHub({ hub }) {
  return (
    <div className="relative overflow-x-hidden bg-background pt-16 selection:bg-emerald-500/30 md:pt-20">
      <Hero hub={hub} />
      <Situation hub={hub} />
      <Offerings hub={hub} />
      <Approach hub={hub} />
      <Proof hub={hub} />
      <Fit hub={hub} />
      <CTA hub={hub} />
    </div>
  );
}

export default DecisionIntelligenceHub;
