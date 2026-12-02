// @ts-nocheck
"use client";

/*
 * Shared sections for service sub-pages (Build Your Foundation and friends).
 * Service-page language — heavy type, 3px rules, offset shadows — with every
 * section sized to one desktop viewport (min-h = 100vh − navbar) and tightened
 * on short screens via `lg-short:`. Pages pass their own copy as data.
 *
 *   ProblemSection · DeliverablesSection · ProcessSection (week Gantt)
 *   CaseStudiesSection (tabs when >1) · FaqSection (+ related) · CtaSection
 */

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatePresence, m as motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

const SECTION =
  "relative flex flex-col justify-center py-16 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-12 lg-short:py-7";
const CONTAINER = "container relative z-10 mx-auto w-full max-w-[1400px] px-6";
const H2 =
  "text-[2.25rem] font-black uppercase leading-[0.92] tracking-tighter md:text-[3rem] lg:text-[clamp(2.5rem,3.4vw,3.25rem)] lg-short:text-[2.4rem]";

const TONES = {
  rose: { bar: "bg-rose-500", text: "text-rose-700" },
  amber: { bar: "bg-amber-500", text: "text-amber-800" },
  indigo: { bar: "bg-indigo-500", text: "text-indigo-700" },
};

const rise = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Eyebrow({ children, dark }) {
  return (
    <p
      className={`mb-3 flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] lg-short:mb-2 ${
        dark ? "text-emerald-400" : "text-emerald-700"
      }`}
    >
      <span
        className={`h-[3px] w-10 ${dark ? "bg-emerald-400" : "bg-emerald-600"}`}
      />
      {children}
    </p>
  );
}

function SectionHeader({ eyebrow, title, intro, dark, aside, wide }) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-6 lg:mb-6 lg:grid-cols-12 lg:items-end lg-short:mb-5">
      <div className={wide ? "lg:col-span-9" : "lg:col-span-7"}>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className={`${H2} ${dark ? "text-background" : "text-foreground"}`}>
          {title}
        </h2>
      </div>
      {aside ??
        (intro && (
          <p
            className={`text-[15px] font-semibold leading-relaxed lg:col-span-5 ${
              dark ? "text-background/75" : "text-muted-foreground"
            }`}
          >
            {intro}
          </p>
        ))}
    </div>
  );
}

/* ─── The problem ────────────────────────────────────────────────────── */

export function ProblemSection({ title, intro, problems }) {
  return (
    <section className={`${SECTION} bg-muted/20`}>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className={CONTAINER}>
        <div className="border-b-[3px] border-foreground pb-1">
          <SectionHeader eyebrow="The problem" title={title} intro={intro} />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3 lg-short:mt-5">
          {problems.map((p, i) => {
            const tone = TONES[p.tone] ?? TONES.rose;
            return (
              <motion.article
                key={p.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={rise}
                className="flex flex-col border-[3px] border-foreground bg-card shadow-[8px_8px_0_0_hsl(var(--foreground)/0.08)]"
              >
                <div className={`h-1.5 ${tone.bar}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6 lg-short:p-5">
                  <div className="mb-4 flex items-start justify-between lg-short:mb-3">
                    <p.icon
                      className={`h-7 w-7 ${tone.text}`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  {p.stat && (
                    <>
                      <p
                        className={`text-[2.5rem] font-black leading-none tracking-tighter ${tone.text} lg-short:text-[2rem]`}
                      >
                        {p.stat}
                      </p>
                      <p className="mb-4 mt-1 text-[12px] font-bold uppercase tracking-wider text-muted-foreground lg-short:mb-3">
                        {p.statLabel}
                      </p>
                    </>
                  )}
                  <h3 className="mb-2 text-xl font-black uppercase leading-[1.05] tracking-tight text-foreground lg-short:text-lg">
                    {p.title}
                  </h3>
                  <p className="text-[14px] font-semibold leading-relaxed text-muted-foreground lg-short:text-[13px] lg-short:leading-snug">
                    {p.body}
                  </p>
                  {p.points && (
                    <div className="mt-4 lg-short:mt-3">
                      <p className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-foreground">
                        {p.points.label}
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {p.points.items.map((x) => (
                          <li
                            key={x}
                            className="border-2 border-foreground/15 bg-background px-2 py-1 text-[12px] font-bold text-foreground"
                          >
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {p.fix ? (
                  <p className="flex items-center gap-2 border-t-[3px] border-foreground bg-emerald-50 px-6 py-3 text-[13px] font-bold text-emerald-900 lg-short:px-5 lg-short:py-2.5">
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    {p.fix}
                  </p>
                ) : (
                  p.reality && (
                    <div className="border-t-[3px] border-foreground bg-muted/50 px-6 py-3 lg-short:px-5 lg-short:py-2.5">
                      <p
                        className={`mb-0.5 text-[11px] font-black uppercase tracking-[0.18em] ${tone.text}`}
                      >
                        The reality
                      </p>
                      <p className="text-[13px] font-bold leading-snug text-foreground">
                        {p.reality}
                      </p>
                    </div>
                  )
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Deliverables ───────────────────────────────────────────────────── */

export function DeliverablesSection({ title = "Deliverables", intro, items }) {
  const cols =
    items.length === 5
      ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      : items.length === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2 lg:grid-cols-4";
  return (
    <section
      className={`${SECTION} border-y-[8px] border-foreground bg-background`}
    >
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="What you get"
          title={title}
          aside={
            intro && (
              <p className="border-l-[4px] border-emerald-600 pl-5 text-[15px] font-semibold leading-relaxed text-muted-foreground lg:col-span-5">
                {intro}
              </p>
            )
          }
        />
        <ol className={`grid grid-cols-1 gap-5 ${cols}`}>
          {items.map((d, i) => (
            <motion.li
              key={d.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={rise}
              className="group flex flex-col border-[3px] border-foreground bg-card shadow-[6px_6px_0_0_hsl(var(--emerald-600)/0.25)] transition-[box-shadow,transform] duration-300 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_hsl(var(--emerald-600)/0.4)]"
            >
              <div className="flex items-center justify-between border-b-[3px] border-foreground bg-muted/40 px-5 py-3 lg-short:py-2.5">
                <span className="flex h-10 w-10 items-center justify-center border-2 border-foreground bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white lg-short:h-9 lg-short:w-9">
                  <d.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-2xl font-black text-foreground/60">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 lg-short:p-4">
                <h3 className="mb-2 text-lg font-black uppercase leading-[1.05] tracking-tight text-foreground">
                  {d.title}
                </h3>
                <p className="mb-4 text-[14px] font-semibold leading-relaxed text-muted-foreground lg-short:mb-3 lg-short:text-[13px] lg-short:leading-snug">
                  {d.text}
                </p>
                <p className="mt-auto flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-emerald-800">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-emerald-600 text-white">
                    <Check
                      className="h-3 w-3"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  {d.tag}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── Process: week Gantt ────────────────────────────────────────────── */

export function ProcessSection({ intro, weeks, steps }) {
  const every = weeks > 12 ? 4 : 1; // label every Nth week on long timelines
  const cols = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };
  return (
    <section className={`${SECTION} bg-card`}>
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="How we deliver"
          title="Our process."
          intro={intro}
        />

        <div className="border-[3px] border-foreground bg-background shadow-[10px_10px_0_0_hsl(var(--foreground)/0.08)]">
          <div className="hidden grid-cols-12 border-b-[3px] border-foreground lg:grid">
            <div className="col-span-7 border-r-[3px] border-foreground px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.2em] text-foreground">
              Phase
            </div>
            <div className="col-span-5 grid" style={cols}>
              {Array.from({ length: weeks }, (_, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap border-r border-foreground/10 py-2.5 text-center font-mono text-[11px] font-bold text-muted-foreground last:border-r-0"
                >
                  {i % every === 0 ? `W${i + 1}` : ""}
                </span>
              ))}
            </div>
          </div>

          <ol>
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="grid grid-cols-1 border-b-2 border-foreground/10 last:border-b-0 lg:grid-cols-12"
              >
                <div className="col-span-7 flex gap-4 px-5 py-4 lg:border-r-[3px] lg:border-foreground lg:py-3 lg-short:py-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-foreground font-mono text-sm font-black text-background">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-700">
                      {s.phase} · Week{" "}
                      {s.from === s.to ? s.from : `${s.from}–${s.to}`}
                    </p>
                    <h3 className="text-lg font-black uppercase leading-tight tracking-tight text-foreground lg:text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-0.5 text-[14px] font-semibold leading-snug text-muted-foreground lg-short:text-[13px]">
                      {s.desc}
                    </p>
                  </div>
                </div>
                <div
                  className="relative col-span-5 hidden lg:grid"
                  style={cols}
                >
                  {Array.from({ length: weeks }, (_, w) => (
                    <span
                      key={w}
                      className="border-r border-foreground/10 last:border-r-0"
                      aria-hidden="true"
                    />
                  ))}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + i * 0.12,
                      ease: "easeOut",
                    }}
                    className="absolute top-1/2 h-7 origin-left -translate-y-1/2 border-2 border-foreground bg-emerald-500 shadow-[3px_3px_0_0_hsl(var(--foreground))]"
                    style={{
                      left: `calc(${((s.from - 1) / weeks) * 100}% + 4px)`,
                      width: `calc(${((s.to - s.from + 1) / weeks) * 100}% - 8px)`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─── Case studies ───────────────────────────────────────────────────── */

export function CaseStudiesSection({
  eyebrow = "Real examples",
  title,
  cases,
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const c = cases[active];
  const tabs = cases.length > 1;
  const many = c.metrics.length > 2;
  return (
    <section
      className={`${SECTION} border-y-[6px] border-emerald-600 bg-foreground text-background`}
    >
      <div className={CONTAINER}>
        <SectionHeader
          dark
          wide={!tabs}
          eyebrow={eyebrow}
          title={title}
          aside={
            tabs ? (
              <div
                role="tablist"
                aria-label="Case studies"
                className="flex gap-3 lg:col-span-5 lg:justify-end"
              >
                {cases.map((x, i) => (
                  <button
                    key={x.code}
                    type="button"
                    role="tab"
                    id={`${id}-t${i}`}
                    aria-selected={active === i}
                    aria-controls={`${id}-p`}
                    onClick={() => setActive(i)}
                    className={`flex-1 border-[3px] px-4 py-3 text-left transition-colors lg:flex-none ${
                      active === i
                        ? "border-emerald-400 bg-emerald-400 text-foreground"
                        : "border-background/25 text-background hover:border-background/60"
                    }`}
                  >
                    <span className="block font-mono text-[11px] font-black">
                      {x.code}
                    </span>
                    <span className="block text-[13px] font-bold leading-tight">
                      {x.useCase}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-background/70 lg:col-span-3 lg:text-right">
                {c.code} — {c.useCase}
              </p>
            )
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={c.code}
            id={`${id}-p`}
            {...(tabs
              ? { role: "tabpanel", "aria-labelledby": `${id}-t${active}` }
              : {})}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 border-[3px] border-background/20 lg:grid-cols-12"
          >
            <div className="flex flex-col border-b-[3px] border-background/20 bg-background/[0.04] p-6 lg:col-span-4 lg:border-b-0 lg:border-r-[3px] lg-short:p-5">
              <p className="mb-3 text-[11px] font-black uppercase tracking-[0.2em] text-emerald-400">
                Outcome
              </p>
              <dl
                className={
                  many
                    ? "space-y-3 lg-short:space-y-2"
                    : "space-y-4 lg-short:space-y-3"
                }
              >
                {c.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border-l-[4px] border-emerald-400 pl-4"
                  >
                    <dt className="sr-only">{m.label}</dt>
                    <dd
                      className={`font-black leading-none tracking-tighter text-emerald-400 ${
                        many
                          ? "text-[1.9rem] lg-short:text-[1.6rem]"
                          : "text-[2.25rem] lg-short:text-[1.9rem]"
                      }`}
                    >
                      {m.value}
                    </dd>
                    <dd className="mt-1 text-[12px] font-bold uppercase tracking-wider text-background/70">
                      {m.label}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[14px] font-medium leading-relaxed text-background/80 lg-short:mt-3 lg-short:text-[13px]">
                {c.outcome}
              </p>
              {c.industry && (
                <Link
                  href={c.industry.href}
                  className="mt-auto inline-flex items-center gap-2 pt-4 text-[13px] font-black uppercase tracking-wider text-background hover:text-emerald-400"
                >
                  {c.industry.label}{" "}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="p-6 lg:col-span-8 lg:p-7 lg-short:p-5">
              {c.title && (
                <h3 className="mb-4 text-[1.5rem] font-black uppercase leading-[1.05] tracking-tight text-emerald-400 lg:text-[1.75rem] lg-short:mb-3 lg-short:text-[1.35rem]">
                  {c.title}
                </h3>
              )}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg-short:gap-4">
                <div>
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.2em] text-background">
                    Situation
                  </p>
                  <p className="text-[14px] font-medium leading-relaxed text-background/80 lg-short:text-[13px] lg-short:leading-snug">
                    {c.situation}
                  </p>
                  {c.extra && (
                    <>
                      <p className="mb-2 mt-5 text-[11px] font-black uppercase tracking-[0.2em] text-background lg-short:mt-3">
                        {c.extra.label}
                      </p>
                      <ul className="space-y-1.5">
                        {c.extra.items.map((t) => (
                          <li
                            key={t}
                            className="flex gap-2 text-[13px] leading-snug text-background/80"
                          >
                            <span
                              className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-amber-400"
                              aria-hidden="true"
                            />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {c.tech?.length > 0 && (
                    <>
                      <p className="mb-2 mt-5 text-[11px] font-black uppercase tracking-[0.2em] text-background lg-short:mt-3">
                        Technical details
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {c.tech.map((t) => (
                          <li
                            key={t}
                            className="border border-background/25 px-2 py-1 font-mono text-[11px] text-background/80"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.2em] text-background">
                    What we built
                  </p>
                  <ul className="space-y-2.5 lg-short:space-y-1.5">
                    {c.built.map(([k, v]) => (
                      <li
                        key={v}
                        className="flex gap-2.5 text-[14px] leading-snug text-background/80 lg-short:text-[13px]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-emerald-400 text-foreground">
                          <Check
                            className="h-3 w-3"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                        </span>
                        <span>
                          {k && (
                            <strong className="font-bold text-background">
                              {k}:{" "}
                            </strong>
                          )}
                          {v}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ─── FAQ + related ──────────────────────────────────────────────────── */

export function FaqSection({ faqs, related }) {
  return (
    <section className={`${SECTION} bg-background`}>
      <div
        className={`${CONTAINER} grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16`}
      >
        <div className="lg:col-span-7">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className={`${H2} mb-6 text-foreground lg-short:mb-4`}>
            Questions.
          </h2>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full space-y-3"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-[3px] border-foreground bg-card px-5"
              >
                <AccordionTrigger className="py-5 text-left text-base font-black uppercase tracking-tight hover:no-underline lg:text-lg lg-short:py-4">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] font-semibold leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="lg:col-span-5">
          <Eyebrow>Related services</Eyebrow>
          <h2 className={`${H2} mb-6 text-foreground lg-short:mb-4`}>
            Keep building.
          </h2>
          <ul className="space-y-3">
            {related.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex items-center justify-between gap-4 border-[3px] border-foreground bg-card px-5 py-4 shadow-[5px_5px_0_0_hsl(var(--foreground)/0.08)] transition-[box-shadow,transform] duration-300 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_hsl(var(--emerald-600)/0.4)]"
                >
                  <span>
                    <span className="block text-lg font-black uppercase tracking-tight text-foreground">
                      {r.title}
                    </span>
                    <span className="block text-[13px] font-semibold text-muted-foreground">
                      {r.note}
                    </span>
                  </span>
                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-emerald-600 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ────────────────────────────────────────────────────────────── */

export function CtaSection({ title, text, cta, href, secondary }) {
  return (
    <section className="relative overflow-hidden border-t-[8px] border-emerald-600 bg-foreground py-20 text-background lg:py-24 lg-short:py-14">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div
        className={`${CONTAINER} grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end`}
      >
        <div className="lg:col-span-8">
          <h2 className="text-[2.5rem] font-black uppercase leading-[0.9] tracking-tighter sm:text-[3.5rem] lg:text-[clamp(3.25rem,4.6vw,4.5rem)]">
            {title}
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="mb-6 text-lg font-bold leading-relaxed text-background/80">
            {text}
          </p>
          <Link
            href={href}
            className="group inline-flex min-h-14 items-center gap-3 border-[3px] border-background bg-background px-6 py-3 text-xs font-black uppercase tracking-[0.15em] text-foreground shadow-[6px_6px_0_0_hsl(var(--emerald-600))] transition-[box-shadow,transform] duration-300 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none sm:text-sm"
          >
            {cta}
            <ChevronRight
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="mt-5 block w-fit text-sm font-black uppercase tracking-[0.15em] text-background underline decoration-emerald-400 decoration-2 underline-offset-[6px] hover:text-emerald-400"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
