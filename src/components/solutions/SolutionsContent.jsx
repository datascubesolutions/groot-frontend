// @ts-nocheck
"use client";

/*
 * /solutions — an editorial "report" rather than another card grid.
 * Its own palette (paper, ink, one terracotta accent), serif display type,
 * and hairline rules instead of boxes, so it reads differently from the
 * Services, Industries and Microsoft pages.
 *
 * Hero (outcome ledger) → solution index + spread → flow line →
 * industry contents → timeline + FAQ → ink CTA band.
 * Every section fits one desktop viewport and tightens on short screens.
 */

import { INDUSTRIES } from "@/lib/industries/data";
import { OUTCOMES, SOLUTIONS, SOLUTION_FAQS } from "@/lib/solutions/data";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Home,
  Minus,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

/* Palette — unique to this page */
const PAPER = "bg-[#F4F1EA]";
const PAPER_2 = "bg-[#ECE7DB]";
const INK = "text-[#16181D]";
const MUTED = "text-[#55595F]"; // ≈6.3:1 on paper
const RULE = "border-[#D6CFBF]";
const ACCENT = "text-[#B4400E]"; // terracotta, ≈5:1 on paper

const SECTION =
  "relative flex flex-col justify-center py-16 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-12 lg-short:py-7";
const CONTAINER = "relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const KICKER = `mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] ${ACCENT} lg-short:mb-3`;
const DISPLAY = `font-serif font-normal tracking-[-0.02em] ${INK}`;
const H2 = `${DISPLAY} text-[2.3rem] leading-[1.05] sm:text-[2.8rem] lg:text-[clamp(2.6rem,3.6vw,3.5rem)] lg-short:text-[2.4rem]`;
const LINK_U = `underline decoration-[#B4400E] decoration-2 underline-offset-[6px] hover:text-[#B4400E]`;

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function Kicker({ n, children }) {
  return (
    <p className={KICKER}>
      <span className="font-mono text-[11px] tracking-normal">{n}</span>
      <span className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}

/* ─── 1. Hero: outcome ledger ─────────────────────────────────────────── */

function Hero({ onPick }) {
  return (
    <section
      className={`${SECTION} ${PAPER} pt-6 lg:justify-start lg:pt-5 lg-short:pt-3`}
    >
      <div className={`${CONTAINER} lg:flex lg:flex-1 lg:flex-col`}>
        <nav aria-label="Breadcrumb" className="mb-6 lg-short:mb-3">
          <ol className={`flex items-center gap-1.5 text-sm ${MUTED}`}>
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded px-1 hover:text-[#16181D]"
              >
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            </li>
            <li aria-current="page" className={`px-1 font-medium ${INK}`}>
              Solutions
            </li>
          </ol>
        </nav>

        <div
          className={`grid grid-cols-1 gap-12 border-t ${RULE} pt-8 lg:my-auto lg:grid-cols-12 lg:gap-12 lg-short:pt-5`}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <motion.p variants={rise} className={KICKER}>
                <span className="font-mono text-[11px] tracking-normal">
                  Vol. 01
                </span>
                <span className="h-px w-8 bg-current opacity-50" />
                Solutions report
              </motion.p>
              <motion.h1
                variants={rise}
                className={`${DISPLAY} text-[3rem] leading-[0.98] sm:text-[4.2rem] lg:text-[clamp(4rem,5.8vw,5.75rem)] lg-short:text-[3.9rem]`}
              >
                Business problems in.
                <br />
                <em className={`not-italic ${ACCENT}`}>Measurable</em> outcomes
                out.
              </motion.h1>
            </div>
            <motion.div
              variants={rise}
              className="mt-8 grid gap-6 lg-short:mt-5"
            >
              <p
                className={`max-w-lg text-[17px] leading-relaxed ${MUTED} lg-short:text-base`}
              >
                We don&apos;t sell technology for its own sake. Each solution
                starts with a problem your leadership already feels — and ends
                with a number that moved.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#16181D] px-6 text-[15px] font-semibold text-[#F4F1EA] transition-colors hover:bg-[#B4400E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4400E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA]"
                >
                  Discuss your challenge <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#find-your-solution"
                  className={`text-[15px] font-semibold ${INK} ${LINK_U}`}
                >
                  Read the index
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Ledger */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="flex items-baseline justify-between border-b-2 border-[#16181D] pb-2">
              <p
                className={`text-[12px] font-semibold uppercase tracking-[0.2em] ${INK}`}
              >
                Outcomes ledger
              </p>
              <p className={`text-[12px] ${MUTED}`}>Published client results</p>
            </div>
            <ol>
              {OUTCOMES.map((o, i) => (
                <li key={o.label}>
                  <a
                    href="#find-your-solution"
                    onClick={() => onPick(o.solution)}
                    className={`group grid grid-cols-[auto_1fr_auto] items-baseline gap-4 border-b ${RULE} py-3 transition-colors hover:bg-[#ECE7DB]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4400E] lg-short:py-2.5`}
                  >
                    <span className={`font-mono text-[11px] ${MUTED}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-serif text-[1.7rem] leading-none tabular-nums lg-short:text-[1.55rem] ${i === 0 ? ACCENT : INK}`}
                      >
                        {o.value}
                      </span>
                      <span className={`mt-1.5 block text-[13px] ${MUTED}`}>
                        {o.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${MUTED}`}
                      >
                        {o.tag}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#B4400E] opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── 2. Index + spread ───────────────────────────────────────────────── */

function Finder({ active, setActive }) {
  const s = SOLUTIONS[active];
  const tabsId = useId();
  return (
    <section
      id="find-your-solution"
      className={`${SECTION} scroll-mt-16 ${PAPER_2}`}
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Index */}
          <div className="lg:col-span-4">
            <Kicker n="§1">The index</Kicker>
            <h2 className={`${H2} mb-6 lg-short:mb-4`}>
              Which of these sounds familiar?
            </h2>
            <div
              role="tablist"
              aria-label="Solutions"
              aria-orientation="vertical"
              className="border-t-2 border-[#16181D]"
            >
              {SOLUTIONS.map((item, i) => {
                const on = i === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`${tabsId}-tab-${i}`}
                    aria-selected={on}
                    aria-controls={`${tabsId}-panel`}
                    onClick={() => setActive(i)}
                    className={`group relative grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-2 border-b ${RULE} py-2.5 pl-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4400E] lg-short:py-[7px] ${on ? "bg-[#F4F1EA]" : "hover:bg-[#F4F1EA]/60"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${on ? "bg-[#B4400E]" : "bg-transparent"}`}
                    />
                    <span
                      className={`font-mono text-[12px] ${on ? ACCENT : MUTED}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[15px] leading-snug ${on ? `font-semibold ${INK}` : `${MUTED} group-hover:text-[#16181D]`}`}
                    >
                      {item.short}
                    </span>
                    <span
                      className={`pr-3 font-serif text-[15px] tabular-nums ${on ? ACCENT : MUTED}`}
                    >
                      {item.proof.metric}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spread */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={s.id}
                id={`${tabsId}-panel`}
                role="tabpanel"
                aria-labelledby={`${tabsId}-tab-${active}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col"
              >
                <header className="border-b-2 border-[#16181D] pb-5 lg-short:pb-3">
                  <p className={`mb-2 font-mono text-[12px] ${ACCENT}`}>
                    {String(active + 1).padStart(2, "0")} /{" "}
                    {String(SOLUTIONS.length).padStart(2, "0")}
                  </p>
                  <h3
                    className={`${DISPLAY} text-[2rem] leading-[1.08] lg:text-[2.4rem] lg-short:text-[1.9rem]`}
                  >
                    {s.title}
                  </h3>
                  <p className={`mt-2 text-[15px] ${MUTED}`}>
                    For{" "}
                    {/^[A-Z][a-z]/.test(s.audience)
                      ? s.audience.charAt(0).toLowerCase() + s.audience.slice(1)
                      : s.audience}
                    .
                  </p>
                </header>

                <div className="grid flex-1 grid-cols-1 md:grid-cols-3 md:divide-x md:divide-[#D6CFBF]">
                  <div className="py-5 md:pr-6 lg-short:py-3.5">
                    <p
                      className={`mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] ${INK} lg-short:mb-2`}
                    >
                      The symptoms
                    </p>
                    <ul className="space-y-3 lg-short:space-y-2">
                      {s.symptoms.map((x) => (
                        <li
                          key={x}
                          className={`font-serif text-[17px] italic leading-snug ${INK} lg-short:text-[15px]`}
                        >
                          “{x}”
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="py-5 md:px-6 lg-short:py-3.5">
                    <p
                      className={`mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] ${INK} lg-short:mb-2`}
                    >
                      What we build
                    </p>
                    <ol className="space-y-2.5 lg-short:space-y-1.5">
                      {s.build.map((x, i) => (
                        <li
                          key={x}
                          className={`grid grid-cols-[1.25rem_1fr] text-[14px] leading-snug ${INK} lg-short:text-[13px]`}
                        >
                          <span
                            className={`font-mono text-[11px] leading-[1.6] ${ACCENT}`}
                          >
                            {i + 1}
                          </span>
                          {x}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="flex flex-col py-5 md:pl-6 lg-short:py-3.5">
                    <p
                      className={`mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] ${INK} lg-short:mb-2`}
                    >
                      The proof
                    </p>
                    <p
                      className={`font-serif text-[3.2rem] leading-none tabular-nums ${ACCENT} lg-short:text-[2.6rem]`}
                    >
                      {s.proof.metric}
                    </p>
                    <p className={`mt-2 text-[14px] font-medium ${INK}`}>
                      {s.proof.metricLabel}
                    </p>
                    {s.proof.stats?.map((st) => (
                      <p
                        key={st.label}
                        className={`mt-3 border-t ${RULE} pt-3 text-[13px] ${MUTED} lg-short:mt-2 lg-short:pt-2`}
                      >
                        <span
                          className={`mr-1.5 font-serif text-[1.15rem] tabular-nums ${INK}`}
                        >
                          {st.value}
                        </span>
                        {st.label}
                      </p>
                    ))}
                    <p
                      className={`mt-3 text-[13px] italic leading-snug ${MUTED} lg-short:mt-2`}
                    >
                      {s.proof.title}
                    </p>
                    <Link
                      href={s.proof.href}
                      className={`mt-auto inline-flex items-center gap-1.5 pt-3 text-[14px] font-semibold ${INK} underline decoration-[#B4400E] decoration-2 underline-offset-4 hover:text-[#B4400E]`}
                    >
                      {s.proof.linkLabel} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <footer
                  className={`flex flex-col gap-3 border-t ${RULE} pt-4 sm:flex-row sm:items-center sm:justify-between lg-short:pt-3`}
                >
                  <p className={`text-[13px] ${MUTED}`}>
                    <span
                      className={`mr-2 font-semibold uppercase tracking-[0.16em] ${INK}`}
                    >
                      Built with
                    </span>
                    {s.stack.join(" · ")}
                  </p>
                  <p className="flex flex-wrap gap-x-5 gap-y-1">
                    {s.services.map((sv) => (
                      <Link
                        key={sv.href}
                        href={sv.href}
                        className={`inline-flex items-center gap-1 text-[13px] font-semibold ${ACCENT} hover:underline`}
                      >
                        {sv.label} <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </p>
                </footer>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 3. Flow line ───────────────────────────────────────────────────── */

const LAYERS = [
  ["Your sources", "ERP, CRM, telematics, APIs and files"],
  ["Integrate", "Data Factory pipelines with alerting"],
  ["Govern & store", "OneLake Lakehouse, Purview labels and lineage"],
  ["Model", "Certified semantic models, row-level security"],
  ["Deliver", "Power BI, Teams, Copilot and AI agents"],
];

function Flow() {
  return (
    <section className={`${SECTION} ${PAPER}`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker n="§2">One foundation</Kicker>
            <h2 className={H2}>
              The first solution is the hardest.{" "}
              <span className={ACCENT}>The second is faster.</span>
            </h2>
          </div>
          <p
            className={`text-[17px] leading-relaxed ${MUTED} lg:col-span-5 lg-short:text-base`}
          >
            Every solution runs on the same governed Microsoft foundation — so
            the pipelines, models and controls built once are reused by the
            next. By the third, it&apos;s a repeatable process.
          </p>
        </div>

        <ol className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-5 sm:gap-4 lg-short:mt-9">
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[11px] hidden h-px bg-[#16181D] sm:block"
          />
          {LAYERS.map(([name, desc], i) => {
            const last = i === LAYERS.length - 1;
            return (
              <motion.li
                key={name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={rise}
                className="relative"
              >
                <span
                  className={`relative z-10 mb-5 flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 lg-short:mb-3 ${last ? "border-[#B4400E] bg-[#B4400E]" : "border-[#16181D] bg-[#F4F1EA]"}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${last ? "bg-[#F4F1EA]" : "bg-[#16181D]"}`}
                  />
                </span>
                <p className={`font-mono text-[11px] ${MUTED}`}>0{i + 1}</p>
                <h3
                  className={`${DISPLAY} mt-1 text-[1.5rem] leading-tight lg-short:text-[1.3rem]`}
                >
                  {name}
                </h3>
                <p className={`mt-2 text-[14px] leading-snug ${MUTED}`}>
                  {desc}
                </p>
              </motion.li>
            );
          })}
        </ol>

        <div className="mt-14 border-t-2 border-[#16181D] lg-short:mt-8">
          {[
            ["Solution one", "builds the foundation", "100%"],
            ["Solution two", "reuses pipelines and models", "60%"],
            ["Solution three", "becomes a repeatable process", "30%"],
          ].map(([a, b, w]) => (
            <div
              key={a}
              className={`grid grid-cols-1 items-center gap-2 border-b ${RULE} py-3 sm:grid-cols-[19rem_1fr] lg-short:py-2`}
            >
              <p className={`text-[14px] ${INK}`}>
                <span className="font-semibold">{a}</span>{" "}
                <span className={MUTED}>{b}</span>
              </p>
              <div className="h-2 bg-[#E2DCCE]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: w }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="h-full bg-[#B4400E]"
                />
              </div>
            </div>
          ))}
          <p className={`mt-2 text-[12px] ${MUTED}`}>
            Bars illustrate new build effort; they are not a measured figure.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── 4. Industry contents ───────────────────────────────────────────── */

function Industries() {
  return (
    <section className={`${SECTION} ${PAPER_2}`}>
      <div className={CONTAINER}>
        <div className="mb-8 grid grid-cols-1 gap-6 lg:mb-10 lg:grid-cols-12 lg:items-end lg-short:mb-5">
          <div className="lg:col-span-7">
            <Kicker n="§3">By industry</Kicker>
            <h2 className={H2}>The same problems, in your language.</h2>
          </div>
          <p
            className={`text-[17px] leading-relaxed ${MUTED} lg:col-span-5 lg-short:text-base`}
          >
            Each industry page shows the metrics, systems and case studies that
            matter in your sector.
          </p>
        </div>
        <ol className="grid grid-cols-1 border-t-2 border-[#16181D] md:grid-cols-2 md:gap-x-12">
          {INDUSTRIES.map((ind, i) => (
            <li key={ind.slug}>
              <Link
                href={`/industries/${ind.slug}`}
                className={`group flex items-baseline gap-3 border-b ${RULE} py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4400E] lg-short:py-3`}
              >
                <span className={`font-mono text-[11px] ${MUTED}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-serif text-[1.3rem] leading-tight ${INK} transition-colors group-hover:text-[#B4400E] lg-short:text-[1.15rem]`}
                >
                  {ind.name}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-1 min-w-6 flex-1 -translate-y-1 border-b border-dotted border-[#A8A293]"
                />
                {ind.stat ? (
                  <span className="whitespace-nowrap text-right">
                    <span
                      className={`font-serif text-[1.15rem] tabular-nums ${ACCENT}`}
                    >
                      {ind.stat.value}
                    </span>
                    <span
                      className={`ml-2 hidden text-[13px] xl:inline ${MUTED}`}
                    >
                      {ind.stat.label}
                    </span>
                  </span>
                ) : (
                  <span className={`text-[13px] ${MUTED}`}>Explore</span>
                )}
                <ArrowUpRight className="h-4 w-4 shrink-0 self-center text-[#B4400E] opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── 5. Timeline + FAQ ──────────────────────────────────────────────── */

const WEEKS = 31; // axis: 0 → 31 weeks
const STAGES = [
  {
    n: "01",
    title: "Assess",
    time: "2–3 weeks",
    from: 0,
    min: 2,
    max: 3,
    desc: "Systems, definitions and pain points mapped; solutions ranked by value and effort.",
    out: "Prioritized roadmap",
  },
  {
    n: "02",
    title: "Prove",
    time: "6–8 weeks",
    from: 3,
    min: 6,
    max: 8,
    desc: "One solution on production-grade foundations, live with real users and data.",
    out: "A result leadership can see",
  },
  {
    n: "03",
    title: "Scale",
    time: "10–20 weeks",
    from: 11,
    min: 10,
    max: 20,
    desc: "The next solutions reuse the foundation; your team is trained to run it.",
    out: "A platform your team owns",
  },
];

function Engagement() {
  const [open, setOpen] = useState(0);
  const idp = useId();
  return (
    <section className={`${SECTION} ${PAPER}`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Kicker n="§4">How engagements run</Kicker>
            <h2 className={`${H2} mb-8 lg-short:mb-5`}>
              Small first step. Visible result. Then scale.
            </h2>

            <div
              aria-hidden="true"
              className={`mb-1 flex justify-between font-mono text-[11px] ${MUTED}`}
            >
              {[0, 5, 10, 15, 20, 25, 30].map((w) => (
                <span key={w}>wk {w}</span>
              ))}
            </div>
            <ol className="border-t-2 border-[#16181D]">
              {STAGES.map((st) => (
                <li
                  key={st.n}
                  className={`border-b ${RULE} py-4 lg-short:py-3`}
                >
                  <div
                    aria-hidden="true"
                    className="relative mb-3 h-3 bg-[#E2DCCE] lg-short:mb-2"
                  >
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className="absolute inset-y-0 origin-left bg-[#B4400E]"
                      style={{
                        left: `${(st.from / WEEKS) * 100}%`,
                        width: `${(st.min / WEEKS) * 100}%`,
                      }}
                    />
                    <span
                      className="absolute inset-y-0 bg-[#B4400E]/30"
                      style={{
                        left: `${((st.from + st.min) / WEEKS) * 100}%`,
                        width: `${((st.max - st.min) / WEEKS) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-[2rem_1fr] gap-2">
                    <span className={`font-mono text-[12px] ${ACCENT}`}>
                      {st.n}
                    </span>
                    <div>
                      <p className={INK}>
                        <span className={`${DISPLAY} text-[1.35rem]`}>
                          {st.title}
                        </span>
                        <span
                          className={`ml-3 text-[13px] font-semibold ${MUTED}`}
                        >
                          {st.time}
                        </span>
                      </p>
                      <p className={`mt-1 text-[14px] leading-snug ${MUTED}`}>
                        {st.desc}{" "}
                        <span className={`font-semibold ${INK}`}>
                          → {st.out}.
                        </span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Kicker n="§5">Questions</Kicker>
            <h2 className={`${H2} mb-6 lg-short:mb-4`}>Before you ask.</h2>
            <div className="border-t-2 border-[#16181D]">
              {SOLUTION_FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.question} className={`border-b ${RULE}`}>
                    <h3>
                      <button
                        type="button"
                        id={`${idp}-q${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`${idp}-a${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-start justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4400E] lg-short:py-3"
                      >
                        <span
                          className={`font-serif text-[1.15rem] leading-snug ${isOpen ? ACCENT : INK}`}
                        >
                          {f.question}
                        </span>
                        {isOpen ? (
                          <Minus className="mt-1 h-4 w-4 shrink-0 text-[#B4400E]" />
                        ) : (
                          <Plus className={`mt-1 h-4 w-4 shrink-0 ${MUTED}`} />
                        )}
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`${idp}-a${i}`}
                          role="region"
                          aria-labelledby={`${idp}-q${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p
                            className={`pb-4 text-[15px] leading-relaxed ${MUTED} lg-short:pb-3 lg-short:text-[14px]`}
                          >
                            {f.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 6. Ink band ────────────────────────────────────────────────────── */

function CTA() {
  return (
    <section className="bg-[#16181D] py-20 text-[#F4F1EA] lg:py-24 lg-short:py-14">
      <div
        className={`${CONTAINER} grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end`}
      >
        <div className="lg:col-span-8">
          <p className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F0A27A]">
            <span className="h-px w-8 bg-current opacity-60" /> Next step
          </p>
          <h2 className="font-serif text-[2.6rem] font-normal leading-[1.02] tracking-[-0.02em] sm:text-[3.6rem] lg:text-[4.4rem]">
            Bring us the problem.
            <br />
            <span className="text-[#F0A27A]">We&apos;ll bring the plan.</span>
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="mb-6 text-[17px] leading-relaxed text-[#F4F1EA]/80">
            Thirty minutes is enough to tell you which solution fits, what it
            takes, and whether we&apos;re the right team for it.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F4F1EA] px-6 text-[15px] font-semibold text-[#16181D] transition-colors hover:bg-[#F0A27A]"
            >
              Discuss your challenge <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/assessment"
              className="text-[15px] font-semibold text-[#F4F1EA] underline decoration-[#F0A27A] decoration-2 underline-offset-[6px] hover:text-[#F0A27A]"
            >
              Take the data assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionsContent() {
  const [active, setActive] = useState(0);
  const pick = (id) => {
    const i = SOLUTIONS.findIndex((s) => s.id === id);
    if (i >= 0) setActive(i);
  };
  return (
    <div className={`overflow-x-clip ${PAPER} pt-16 md:pt-20`}>
      <Hero onPick={pick} />
      <Finder active={active} setActive={setActive} />
      <Flow />
      <Industries />
      <Engagement />
      <CTA />
    </div>
  );
}
