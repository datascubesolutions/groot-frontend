// @ts-nocheck
"use client";

/*
 * Service hub template — /services/define-your-roadmap, /build-your-foundation,
 * /decision-intelligence and /ai-that-ships all render from this with their
 * own content (src/lib/services/hubs.js), so the four hubs share one design,
 * one flow and one set of spacing rules:
 *
 *   Hero → Situation → What's included → Approach (dark) → Fit / Case study → CTA (dark)
 *
 * Every section is sized to fit one desktop viewport (min-h = 100vh − navbar)
 * and tightens on short screens (≤ 760px tall) via the `lg-short:` variant.
 */

import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronRight, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ExecDashboardVisual } from "./ServiceVisuals";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const SECTION =
  "relative flex flex-col justify-center py-14 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10 lg-short:py-6";
const CONTAINER =
  "container relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const EYEBROW =
  "mb-3 inline-block border border-emerald-600/30 bg-emerald-600/10 px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.3em] text-emerald-700 lg-short:mb-2";
const H2 =
  "text-[2rem] font-black uppercase leading-[0.92] tracking-tighter text-foreground sm:text-[2.5rem] lg:text-[clamp(2.25rem,3.2vw,3rem)] lg-short:text-[2.15rem]";
const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center gap-2 border-[3px] border-foreground bg-foreground px-6 text-xs font-black uppercase tracking-[0.15em] text-background shadow-[5px_5px_0_0_hsl(var(--emerald-600))] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none sm:text-[13px] lg-short:h-11";
const SECONDARY_BTN =
  "inline-flex h-12 items-center justify-center border-[3px] border-foreground bg-transparent px-6 text-xs font-black uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground/5 sm:text-[13px] lg-short:h-11";

/* ─── Hero visuals ─────────────────────────────────────────────────────── */

function BlueprintVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[min(360px,calc(var(--fit-vh)-300px))] border-[3px] border-foreground bg-card shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)]">
      <Image
        src="/fabric_foundation_blueprint.png"
        alt=""
        fill
        sizes="360px"
        className="object-cover p-3 contrast-110"
        priority
      />
      <div className="pointer-events-none absolute bottom-0 left-5 top-0 border-l border-dashed border-foreground/30" />
      <div className="pointer-events-none absolute left-0 right-0 top-5 border-t border-dashed border-foreground/30" />
    </div>
  );
}

function TerminalVisual() {
  const reduce = useReducedMotion();
  const lines = [
    ["text-emerald-400", "$ ./deploy_rag_agent.sh --env production"],
    ["text-white/60", "→ Connecting to Azure AI Search..."],
    ["text-white/60", "→ Validating Entra ID permissions..."],
    ["text-emerald-400", "✓ Security trimming: ENABLED"],
    ["text-white/60", "→ Grounding model in SharePoint index..."],
    ["text-emerald-400", "✓ RAG pipeline: LIVE"],
    ["text-white/60", "→ Deploying to Azure Container Apps..."],
    ["text-emerald-400", "✓ Endpoint: ACTIVE"],
    ["text-white", "STATUS: AI is in production."],
  ];
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[460px] border-[3px] border-foreground bg-[#0f1d24] shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.25)]"
    >
      <div className="flex items-center gap-2 border-b-[3px] border-white/15 px-4 py-2.5">
        <span className="h-2.5 w-2.5 bg-rose-500" />
        <span className="h-2.5 w-2.5 bg-amber-400" />
        <span className="h-2.5 w-2.5 bg-emerald-400" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-widest text-white/50">
          production_deployment.sh
        </span>
      </div>
      <div className="space-y-2 p-5 font-mono text-[12px] font-bold lg-short:space-y-1.5 lg-short:p-4 lg-short:text-[11px]">
        {lines.map(([c, l], i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.12 }}
            className={c}
          >
            {l}
          </motion.div>
        ))}
        <motion.span
          animate={reduce ? undefined : { opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block h-4 w-2 bg-emerald-400"
        />
      </div>
    </div>
  );
}

/** Define-your-roadmap: assessment → strategy → phased plan, in 90-day increments. */
function RoadmapVisual() {
  const stages = [
    [
      "01",
      "Assess",
      "Current state, scored across six dimensions",
      "w-[28%]",
      "left-0",
    ],
    [
      "02",
      "Strategy",
      "Target Fabric architecture & business case",
      "w-[30%]",
      "left-[24%]",
    ],
    [
      "03",
      "Roadmap",
      "Phased plan in 90-day increments",
      "w-[52%]",
      "left-[48%]",
    ],
  ];
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[460px] border-[3px] border-foreground bg-card shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)]"
    >
      <div className="flex items-center justify-between border-b-[3px] border-foreground bg-[#1b2b36] px-4 py-2.5 text-white">
        <span className="text-[10px] font-black uppercase tracking-[0.25em]">
          Data & AI Roadmap
        </span>
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
          Signal: verified
        </span>
      </div>
      <div className="space-y-3 p-5 lg-short:space-y-2 lg-short:p-4">
        {stages.map(([n, t, d, w, l], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.15 }}
            className="border-2 border-foreground bg-background p-3"
          >
            <div className="mb-2 flex items-baseline gap-2">
              <span className="text-sm font-black text-emerald-700">{n}</span>
              <span className="text-[13px] font-black uppercase tracking-tight text-foreground">
                {t}
              </span>
              <span className="truncate text-[11px] font-semibold text-muted-foreground">
                — {d}
              </span>
            </div>
            <div className="relative h-2 bg-muted">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
                className={`absolute inset-y-0 origin-left bg-emerald-500 ${w} ${l}`}
              />
            </div>
          </motion.div>
        ))}
        <div className="flex justify-between pt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <span>Day 0</span>
          <span>90</span>
          <span>180</span>
          <span>270+</span>
        </div>
      </div>
    </div>
  );
}

/** Scale-your-team: an embedded pod, shown as a sprint roster. */
function TeamVisual() {
  const roster = [
    ["PA", "Principal Architect", "Fractional · 10 hrs/wk", "w-1/4"],
    ["DE", "Data Engineer", "Dedicated", "w-full"],
    ["DE", "Data Engineer", "Dedicated", "w-full"],
    ["BI", "Power BI Developer", "Augmentation", "w-3/4"],
  ];
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[460px] border-[3px] border-foreground bg-card shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)]"
    >
      <div className="flex items-center justify-between border-b-[3px] border-foreground bg-[#1b2b36] px-4 py-2.5 text-white">
        <span className="text-[10px] font-black uppercase tracking-[0.25em]">
          Your sprint · Fabric pod
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{" "}
          Integrated
        </span>
      </div>
      <ul className="divide-y-2 divide-foreground/10 px-5 py-2 lg-short:py-1">
        {roster.map(([ini, role, mode, load], i) => (
          <motion.li
            key={role + i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.12 }}
            className="flex items-center gap-3 py-3 lg-short:py-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-foreground bg-emerald-50 text-[11px] font-black text-emerald-700">
              {ini}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[13px] font-black uppercase tracking-tight text-foreground">
                  {role}
                </span>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  {mode}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 bg-muted">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                  className={`h-full origin-left bg-emerald-500 ${load}`}
                />
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t-[3px] border-foreground bg-muted/40 px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        <span>Your team: product owners</span>
        <span className="text-emerald-700">Day-one ready</span>
      </div>
    </div>
  );
}

const VISUALS = {
  team: TeamVisual,
  blueprint: BlueprintVisual,
  terminal: TerminalVisual,
  roadmap: RoadmapVisual,
  dashboard: () => (
    <div className="w-full max-w-[480px]">
      <ExecDashboardVisual />
    </div>
  ),
};

/* ─── Sections ─────────────────────────────────────────────────────────── */

function Hero({ hub }) {
  const Visual = VISUALS[hub.hero.visual];
  return (
    <section
      className={`${SECTION} pt-6 lg:justify-start lg:pb-6 lg:pt-5 lg-short:pb-3 lg-short:pt-3`}
    >
      <div className={`${CONTAINER} lg:flex lg:flex-1 lg:flex-col`}>
        <nav aria-label="Breadcrumb" className="mb-6 lg-short:mb-3">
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

        {/* Breadcrumb stays under the navbar; the card centres in the rest */}
        <div className="lg:my-auto">
          <div className="grid grid-cols-1 overflow-hidden border-[3px] border-foreground bg-card shadow-[12px_12px_0_0_hsl(var(--emerald-600)/0.15)] lg:grid-cols-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12 lg-short:p-8"
            >
              <motion.p
                variants={fadeIn}
                className="mb-5 inline-flex items-center gap-2 self-start border-2 border-foreground px-3 py-1 text-[11px] font-black uppercase tracking-widest lg-short:mb-4"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {hub.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={fadeIn}
                className="mb-5 text-[2.4rem] font-black uppercase leading-[0.9] tracking-tighter text-foreground sm:text-[3.25rem] lg:text-[clamp(2.75rem,4.2vw,4.25rem)] lg-short:mb-4 lg-short:text-[2.9rem]"
              >
                <span className="block text-emerald-600">
                  {hub.hero.title[0]}
                </span>
                {hub.hero.title[1]}
                {hub.hero.title[2] && (
                  <span className="mt-1 block text-[0.55em] leading-tight text-foreground/60">
                    {hub.hero.title[2]}
                  </span>
                )}
              </motion.h1>
              <motion.p
                variants={fadeIn}
                className="mb-7 max-w-xl border-l-4 border-emerald-600 pl-5 text-base font-semibold leading-relaxed text-muted-foreground lg:text-lg lg-short:mb-5 lg-short:text-base"
              >
                {hub.hero.lead}
              </motion.p>
              <motion.div
                variants={fadeIn}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <Link href={hub.contact} className={PRIMARY_BTN}>
                  {hub.hero.cta} <ChevronRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className={SECONDARY_BTN}>
                  {hub.hero.secondary ?? "Talk to Our Team"}
                </Link>
              </motion.div>
            </motion.div>

            <div className="relative hidden items-center justify-center border-foreground bg-muted/40 p-8 md:flex lg:col-span-5 lg:border-l-[3px] lg-short:p-4">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative flex w-full justify-center"
              >
                {Visual && <Visual />}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Situation({ hub }) {
  const { eyebrow, title, intro, quote, cards } = hub.situation;
  const cols = cards.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <section className={`${SECTION} border-y-[3px] border-foreground bg-card`}>
      <div className={CONTAINER}>
        <div className="mb-8 grid grid-cols-1 gap-6 border-b-[3px] border-foreground pb-6 lg:grid-cols-12 lg:items-end lg-short:mb-5 lg-short:pb-4">
          <div className="lg:col-span-6">
            <span className={EYEBROW}>{eyebrow}</span>
            <h2 className={H2}>{title}</h2>
          </div>
          <div className="lg:col-span-6">
            {quote && (
              <p className="mb-2 text-lg font-black uppercase leading-snug tracking-tight text-foreground lg-short:text-base">
                {quote}
              </p>
            )}
            {intro && (
              <p className="text-[15px] font-semibold leading-relaxed text-muted-foreground lg-short:text-sm">
                {intro}
              </p>
            )}
          </div>
        </div>
        <div className={`grid grid-cols-1 gap-5 ${cols} lg:gap-6`}>
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeIn}
              className="relative border-[3px] border-foreground bg-background p-6 shadow-[8px_8px_0_0_hsl(var(--foreground)/0.08)] lg:p-7 lg-short:p-5"
            >
              <span className="absolute right-4 top-4 text-[11px] font-black uppercase tracking-widest text-emerald-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              {c.tag && (
                <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  {c.tag}
                </span>
              )}
              <h3 className="mb-3 pr-8 text-xl font-black uppercase leading-[1.05] tracking-tight text-foreground lg-short:mb-2 lg-short:text-lg">
                {c.title}
              </h3>
              <p className="text-[15px] font-semibold leading-relaxed text-muted-foreground lg-short:text-sm">
                {c.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Offerings({ hub }) {
  const { title, intro, items } = hub.offerings;
  const cols =
    items.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3";
  return (
    <section className={`${SECTION} bg-background`}>
      <div className={CONTAINER}>
        <div className="mx-auto mb-8 max-w-3xl text-center lg-short:mb-5">
          <span className={EYEBROW}>What&apos;s included</span>
          <h2 className={H2}>{title}</h2>
          {intro && (
            <p className="mt-3 text-[15px] font-semibold text-muted-foreground lg:text-base lg-short:mt-2">
              {intro}
            </p>
          )}
        </div>
        <div className={`grid grid-cols-1 gap-5 ${cols}`}>
          {items.map((it, i) => {
            const body = (
              <>
                <div className="flex items-center justify-between border-b-[3px] border-foreground bg-muted/40 px-4 py-2.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-700">
                    {it.code ?? `0${i + 1}`}
                  </span>
                  {it.href && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 lg-short:p-5">
                  <h3 className="mb-3 text-xl font-black uppercase leading-[1.05] tracking-tight lg-short:text-lg">
                    {it.title}
                  </h3>
                  {it.duration && (
                    <span className="mb-3 w-max border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-widest text-emerald-700">
                      {it.duration}
                    </span>
                  )}
                  <p className="mb-5 text-[15px] font-semibold leading-relaxed text-muted-foreground lg-short:mb-4 lg-short:text-sm">
                    {it.desc}
                  </p>
                  {it.href && (
                    <span className="mt-auto inline-flex items-center text-xs font-black uppercase tracking-[0.2em] text-foreground group-hover:text-emerald-700">
                      Learn more <ChevronRight className="ml-1.5 h-4 w-4" />
                    </span>
                  )}
                </div>
              </>
            );
            const cls =
              "group flex h-full flex-col overflow-hidden border-[3px] border-foreground bg-card shadow-[8px_8px_0_0_hsl(var(--emerald-600)/0.2)] transition-all duration-300";
            return (
              <motion.div
                key={it.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
              >
                {it.href ? (
                  <Link
                    href={it.href}
                    className={`${cls} hover:-translate-y-1 hover:shadow-[12px_12px_0_0_hsl(var(--emerald-600)/0.3)]`}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Approach({ hub }) {
  const { title, steps } = hub.approach;
  return (
    <section
      className={`${SECTION} border-y-[3px] border-foreground bg-[#1b2b36] text-white`}
    >
      <div className={CONTAINER}>
        <div className="mb-6 border-b-[3px] border-white/80 pb-5 lg-short:mb-4 lg-short:pb-4">
          <span className="mb-3 block text-[11px] font-black uppercase tracking-[0.3em] text-emerald-400 lg-short:mb-2">
            Our approach
          </span>
          <h2 className="text-[2rem] font-black uppercase leading-[0.92] tracking-tighter sm:text-[2.5rem] lg:text-[clamp(2.25rem,3.2vw,3rem)] lg-short:text-[2.15rem]">
            {title}
          </h2>
        </div>
        <ol>
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="group grid grid-cols-1 gap-3 border-b-2 border-white/15 py-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg-short:py-4"
            >
              <span className="text-[2.5rem] font-black leading-none tracking-tighter text-emerald-400/60 transition-colors group-hover:text-emerald-400 lg:col-span-1 lg-short:text-[2rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-black uppercase leading-tight tracking-tight lg:col-span-3 lg:text-xl">
                {s.title}
              </h3>
              <p className="border-l-2 border-emerald-400/40 pl-5 text-[15px] font-medium leading-relaxed text-white/75 lg:col-span-8 lg-short:text-sm">
                {s.desc}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fit({ hub }) {
  const { title, scenarios, bullets, start, quoteCard } = hub.fit;
  return (
    <section className={`${SECTION} bg-card`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className={`${EYEBROW} self-start`}>Who this is for</span>
            <h2 className={`${H2} mb-6 lg-short:mb-4`}>{title}</h2>
            {scenarios && (
              <div className="space-y-3">
                {scenarios.map((s) => (
                  <div
                    key={s.title}
                    className="flex gap-4 border-[3px] border-foreground bg-background p-4 shadow-[5px_5px_0_0_hsl(var(--emerald-600)/0.15)] lg-short:p-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-foreground bg-emerald-500 text-white">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <div>
                      <h3 className="mb-1 text-base font-black uppercase leading-tight tracking-tight">
                        {s.title}
                      </h3>
                      <p className="text-sm font-semibold leading-snug text-muted-foreground">
                        {s.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {bullets && (
              <ul className="space-y-4">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[15px] font-semibold leading-relaxed text-foreground"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 bg-emerald-500" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative flex flex-col justify-center border-[3px] border-foreground bg-background p-6 shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)] md:p-8 lg:col-span-6 lg-short:p-6">
            <span className="absolute right-0 top-0 border-b-[3px] border-l-[3px] border-foreground bg-emerald-600/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-700">
              Starting point
            </span>
            {start && (
              <>
                <h2 className="mb-6 mt-2 text-[1.75rem] font-black uppercase leading-[0.95] tracking-tighter text-emerald-700 lg:text-[2rem] lg-short:mb-4">
                  {start.title}
                </h2>
                <ol className="relative space-y-5 pl-10 lg-short:space-y-3">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-[11px] top-2 w-[3px] bg-foreground"
                  />
                  {start.steps.map((s) => (
                    <li key={s.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[38px] top-0.5 h-5 w-5 border-[3px] border-foreground bg-emerald-500"
                      />
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-black uppercase tracking-tight lg:text-lg">
                          {s.title}
                        </h3>
                        <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                          {s.time}
                        </span>
                      </div>
                      <p className="text-sm font-semibold leading-snug text-muted-foreground">
                        {s.desc}
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {quoteCard && (
              <>
                <p className="mb-4 mt-4 text-[1.6rem] font-black uppercase leading-[1.05] tracking-tight text-foreground lg:text-[2rem]">
                  &ldquo;{quoteCard.quote}&rdquo;
                </p>
                <p className="mb-6 text-[15px] font-semibold text-muted-foreground">
                  {quoteCard.text}
                </p>
                <Link
                  href={quoteCard.href}
                  className={`${PRIMARY_BTN} self-start`}
                >
                  {quoteCard.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy({ hub }) {
  const {
    eyebrow = "Case study",
    title,
    stats,
    situation,
    built,
  } = hub.caseStudy;
  return (
    <section className={`${SECTION} bg-card`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <span className={`${EYEBROW} self-start`}>{eyebrow}</span>
            <h2 className={`${H2} mb-6 lg-short:mb-4`}>{title}</h2>
            <dl className="mb-6 grid grid-cols-2 gap-3 lg-short:mb-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse border-[3px] border-foreground bg-background p-4 lg-short:p-3"
                >
                  <dt className="mt-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </dt>
                  <dd className="text-[1.75rem] font-black leading-none tracking-tight text-emerald-600 lg-short:text-2xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link href={hub.contact} className={`${PRIMARY_BTN} self-start`}>
              Discuss This Case <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative flex flex-col justify-center border-[3px] border-foreground bg-background p-6 shadow-[10px_10px_0_0_hsl(var(--emerald-600)/0.2)] md:p-8 lg:col-span-7 lg-short:p-6">
            <span className="absolute right-0 top-0 border-b-[3px] border-l-[3px] border-foreground bg-emerald-600/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-700">
              Execution log
            </span>
            {situation && (
              <div className="mb-5 mt-2 border-b-2 border-foreground/10 pb-5 lg-short:mb-3 lg-short:pb-3">
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  The situation
                </p>
                <p className="text-[15px] font-semibold leading-relaxed text-muted-foreground lg-short:text-sm">
                  {situation}
                </p>
              </div>
            )}
            <p className="mb-5 mt-2 border-b-2 border-foreground/10 pb-3 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground lg-short:mb-3">
              How we built it
            </p>
            <ul className="space-y-4 lg-short:space-y-3">
              {built.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-[15px] font-semibold leading-snug text-foreground lg-short:text-sm"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-foreground bg-emerald-500 text-white">
                    <CheckCircle2 className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA({ hub }) {
  return (
    <section className="border-t-[6px] border-emerald-600 bg-[#1b2b36] py-20 text-white lg:py-24 lg-short:py-14">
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

export function ServiceHub({ hub }) {
  return (
    <div className="relative overflow-x-hidden bg-background pt-16 selection:bg-emerald-500/30 md:pt-20">
      <Hero hub={hub} />
      <Situation hub={hub} />
      <Offerings hub={hub} />
      {hub.approach && <Approach hub={hub} />}
      {hub.caseStudy ? <CaseStudy hub={hub} /> : <Fit hub={hub} />}
      <CTA hub={hub} />
    </div>
  );
}
