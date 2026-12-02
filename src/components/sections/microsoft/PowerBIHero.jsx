// @ts-nocheck
"use client";

/*
 * Power BI page: hero, feature band and benefit previews.
 * Mirrors FabricHero's structure (eyebrow pill → two-line headline with the
 * blue accent line → lead → two CTAs → trust row) so every Microsoft page
 * reads as one family. Power BI yellow appears only inside the product UI.
 */

import { Button } from "@/components/ui/Button";
import { m as motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Calculator,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Filter,
  GitBranch,
  Lock,
  MessageSquare,
  MonitorSmartphone,
  Presentation,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { HERO_BTN_PRIMARY, HERO_BTN_SECONDARY } from "./styles";
import { HeroStack } from "./TechStackStrip";
import { BenefitsSection } from "./BenefitsSection";

const BLUE = "#0067B8";
const PBI = "#F2C811"; // Power BI yellow (product UI only)
const PBI_DARK = "#C9A100";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/** The Power BI product mark: three ascending bars. */
function PbiMark({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="12" width="5" height="9" rx="1.2" fill={PBI_DARK} />
      <rect x="9.5" y="7" width="5" height="14" rx="1.2" fill="#E2B700" />
      <rect x="16" y="3" width="5" height="18" rx="1.2" fill={PBI} />
    </svg>
  );
}

/* ─── Hero illustration: a real-looking report canvas ──────────────────── */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const ACTUAL = [52, 58, 55, 64, 70, 68, 78, 86];
const PLAN = [55, 57, 60, 62, 66, 70, 73, 76];

function ReportCanvas() {
  const max = 100;
  const linePts = PLAN.map(
    (v, i) => `${(i + 0.5) * (100 / PLAN.length)},${100 - (v / max) * 100}`
  ).join(" ");

  return (
    <div className="relative w-full" aria-hidden="true">
      {/* Main report card */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.25)]">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 ring-1 ring-amber-100">
              <PbiMark />
            </span>
            <div>
              <p className="text-[14px] font-semibold leading-tight text-slate-900">
                Executive Overview
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Finance · Refreshed 6:00 AM
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            {["All regions", "EMEA", "North America"].map((r, i) => (
              <span
                key={r}
                className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                  i === 1
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {r}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4 p-5 lg-short:space-y-3 lg-short:p-4">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Revenue", "$12.4M", "+8.2%", true],
              ["Gross margin", "41.6%", "+1.1 pts", true],
              ["Cash position", "$3.1M", "-2.4%", false],
            ].map(([label, value, delta, up]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3 lg-short:py-2.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {label}
                </p>
                <p className="mt-1 text-[20px] font-bold tabular-nums leading-none text-slate-900 lg-short:text-[18px]">
                  {value}
                </p>
                <p
                  className={`mt-1.5 text-[11px] font-semibold tabular-nums ${up ? "text-emerald-700" : "text-rose-600"}`}
                >
                  {up ? "▲" : "▼"} {delta}
                </p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-xl border border-slate-100 px-4 pb-3 pt-3.5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[12px] font-semibold text-slate-700">
                Revenue vs plan ($K)
              </p>
              <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-sm"
                    style={{ background: BLUE }}
                  />
                  Actual
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="h-0.5 w-3 rounded"
                    style={{ background: PBI_DARK }}
                  />
                  Plan
                </span>
              </div>
            </div>
            <div className="relative h-[150px] lg:h-[clamp(110px,calc(var(--fit-vh)-650px),170px)]">
              <div className="absolute inset-0 flex items-end gap-2.5">
                {ACTUAL.map((v, i) => (
                  <motion.div
                    key={MONTHS[i]}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.4 + i * 0.06, duration: 0.5 }}
                    className="flex-1 origin-bottom rounded-t-md"
                    style={{
                      height: `${v}%`,
                      background: i === ACTUAL.length - 1 ? BLUE : "#9CC3E6",
                    }}
                  />
                ))}
              </div>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                <motion.polyline
                  key="plan"
                  points={linePts}
                  fill="none"
                  stroke={PBI_DARK}
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                />
              </svg>
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-500">
              {MONTHS.map((m) => (
                <span key={m} className="flex-1 text-center">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating: certified semantic model */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="absolute -left-6 bottom-[14%] hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg lg:flex xl:-left-10"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
          <BadgeCheck className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[12px] font-semibold text-slate-900">
            Finance semantic model
          </p>
          <p className="text-[11px] font-semibold text-emerald-700">
            Certified · 42 measures
          </p>
        </div>
      </motion.div>

      {/* Floating: row-level security */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25 }}
        className="absolute -right-4 -top-5 hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg md:flex"
      >
        <Lock className="h-4 w-4" style={{ color: BLUE }} />
        <p className="text-[12px] font-semibold text-slate-800">
          RLS: <span className="text-slate-500">Regional manager · EMEA</span>
        </p>
      </motion.div>

      {/* Floating: Copilot insight */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="absolute -bottom-6 right-6 hidden max-w-[280px] items-start gap-2.5 rounded-xl border border-blue-100 bg-white px-4 py-3 shadow-lg md:flex lg-short:-bottom-4"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50">
          <Sparkles className="h-4 w-4" style={{ color: BLUE }} />
        </span>
        <p className="text-[12px] font-medium leading-snug text-slate-700">
          <span className="font-semibold text-slate-900">Copilot:</span> Revenue
          is 8% ahead of plan, led by EMEA services.
        </p>
      </motion.div>
    </div>
  );
}

/* ─── Hero ──────────────────────────────────────────────────────────────── */

export function PowerBIHero({ stack } = {}) {
  return (
    <section className="relative flex w-full flex-col justify-center overflow-hidden bg-[#E7EDF4] bg-[linear-gradient(135deg,#E3EEFA_0%,#F3F7FC_45%,#E6EEFA_100%)] py-14 font-sans lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10 lg-short:py-6">
      <div className="pointer-events-none absolute right-0 top-0 h-[700px] w-[700px] -translate-y-1/3 translate-x-1/4 rounded-full bg-amber-100/60 blur-3xl" />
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/svg/power-bi-icon.svg"
                alt=""
                className="h-4 w-4 object-contain"
              />
              Microsoft Power BI · Business Intelligence
            </motion.p>

            <motion.h1
              variants={fadeIn}
              className="mb-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-[#1d2d34] sm:text-[3.5rem] lg:text-[clamp(3rem,4.6vw,4.1rem)] lg-short:mb-4 lg-short:text-[3rem]"
            >
              <span className="sr-only">Power BI consulting: </span>
              Dashboards people
              <br />
              <span className="text-[#0067B8]">actually use.</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mb-8 max-w-[620px] text-[17px] leading-[1.6] text-[#1b2b36] sm:text-lg lg:text-[1.3rem] 2xl:text-[1.4rem] lg-short:mb-6 lg-short:text-[1.05rem]"
            >
              Self-service analytics with the guardrails that keep Finance from
              losing sleep — built on{" "}
              <strong className="font-bold text-[#1b2b36]">
                certified semantic models
              </strong>{" "}
              in Power BI.
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Button asChild className={HERO_BTN_PRIMARY}>
                <Link href="/contact?service=powerbi-assessment">
                  Get a Dashboard Assessment{" "}
                  <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className={HERO_BTN_SECONDARY}>
                <a href="#why-power-bi">Explore Power BI</a>
              </Button>
            </motion.div>

            <motion.ul
              variants={fadeIn}
              className="mt-10 grid max-w-2xl grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 lg-short:mt-7 lg-short:pt-5"
            >
              {[
                [Lock, "Row-level security & certified models"],
                [Zap, "Fast reports — tuned DAX and refresh"],
                [MonitorSmartphone, "In Teams, Excel & on mobile"],
              ].map(([Icon, text]) => (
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
              <ReportCanvas />
            </div>
          </motion.div>
        </div>
        {stack && <HeroStack page={stack} />}
      </div>
    </section>
  );
}

/* ─── Feature band (mirrors FabricWorkloads) ───────────────────────────── */

const FEATURES = [
  [Database, "Semantic Models"],
  [Calculator, "DAX & Measures"],
  [Lock, "Row-Level Security"],
  [GitBranch, "Deployment Pipelines"],
  [Sparkles, "Copilot in Power BI"],
  [MonitorSmartphone, "Teams & Mobile"],
];

export function PowerBIFeatures() {
  return (
    <section
      aria-labelledby="powerbi-features"
      className="border-y border-[#0067B8]/10 bg-gradient-to-r from-[#F4F8FD] via-white to-[#EEF5FC] py-8"
    >
      <div className="container mx-auto max-w-[1320px] px-6 sm:px-8">
        <h2
          id="powerbi-features"
          className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#0067B8]"
        >
          Power BI, end to end
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURES.map(([Icon, name]) => (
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

/* ─── Benefit previews (one per benefit, in order) ─────────────────────── */

const Panel = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex h-full flex-col gap-3"
  >
    {children}
  </motion.div>
);
const Head = ({ icon: Icon, title, tag }) => (
  <div className="mb-1 flex items-center justify-between">
    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
      <Icon className="h-4 w-4 text-[#0067B8]" /> {title}
    </h3>
    {tag && (
      <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 font-mono text-xs text-[#0067B8]">
        {tag}
      </span>
    )}
  </div>
);

function ConnectVisual() {
  const sources = ["SAP", "Dynamics GP", "Salesforce", "SQL Server", "Excel"];
  return (
    <Panel>
      <Head icon={Database} title="Finance semantic model" tag="5 sources" />
      <div className="grid flex-1 grid-cols-[1fr_auto_1fr] items-center gap-3">
        <ul className="space-y-1.5">
          {sources.map((s) => (
            <li
              key={s}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-700 shadow-sm"
            >
              {s}
            </li>
          ))}
        </ul>
        <ArrowRight className="h-5 w-5 text-slate-400" />
        <div className="flex h-full flex-col justify-center rounded-xl border-2 border-[#0067B8]/30 bg-blue-50/60 p-4 text-center">
          <Database className="mx-auto mb-2 h-6 w-6 text-[#0067B8]" />
          <p className="text-[13px] font-semibold text-slate-900">One model</p>
          <p className="text-[11px] text-slate-600">
            every report reads from it
          </p>
        </div>
      </div>
    </Panel>
  );
}

function GuardrailsVisual() {
  const rows = [
    ["Revenue by segment", "Analyst · Maria", "Certified model"],
    ["Pipeline coverage", "Analyst · Dev", "Certified model"],
    ["Ad-hoc export", "Analyst · Sam", "Blocked: raw tables"],
  ];
  return (
    <Panel>
      <Head icon={BadgeCheck} title="Self-service workspace" tag="Endorsed" />
      <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {rows.map(([r, who, src], i) => (
          <div
            key={r}
            className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 last:border-0"
          >
            <div>
              <p className="text-[13px] font-semibold text-slate-800">{r}</p>
              <p className="text-[11px] text-slate-500">{who}</p>
            </div>
            <span
              className={`rounded-md px-2 py-1 text-[11px] font-semibold ${i < 2 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}
            >
              {src}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function EverywhereVisual() {
  const apps = [
    [Users, "Teams", "Embedded in #finance"],
    [FileSpreadsheet, "Excel", "Analyze in Excel"],
    [Presentation, "PowerPoint", "Live board slides"],
    [MonitorSmartphone, "Mobile", "Executive app"],
  ];
  return (
    <Panel>
      <Head icon={MonitorSmartphone} title="Where insights show up" />
      <div className="grid flex-1 grid-cols-2 gap-3">
        {apps.map(([Icon, name, sub]) => (
          <div
            key={name}
            className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <Icon className="mb-2 h-5 w-5 text-[#0067B8]" />
            <p className="text-[13px] font-semibold text-slate-900">{name}</p>
            <p className="text-[11px] text-slate-500">{sub}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function MeasuresVisual() {
  return (
    <Panel>
      <Head icon={Calculator} title="Measure definition" tag="Revenue" />
      <pre className="flex-1 overflow-hidden rounded-xl border border-slate-800 bg-[#1d2d34] p-4 font-mono text-[12px] leading-relaxed text-slate-200">
        <span className="text-sky-300">Revenue</span> ={"\n"}
        {"  "}
        <span className="text-amber-300">CALCULATE</span>({"\n"}
        {"    "}
        <span className="text-amber-300">SUM</span>(Sales[NetAmount]),{"\n"}
        {"    "}Sales[Status] ={" "}
        <span className="text-emerald-300">&quot;Invoiced&quot;</span>
        {"\n"}
        {"  "}){"\n"}
        <span className="text-slate-400">
          {"// one definition · used by 38 reports"}
        </span>
      </pre>
      <div className="flex items-center gap-2 text-[12px] font-semibold text-emerald-700">
        <CheckCircle2 className="h-4 w-4" /> Same number in every report: $12.4M
      </div>
    </Panel>
  );
}

function CopilotVisual() {
  return (
    <Panel>
      <Head icon={Sparkles} title="Copilot in Power BI" />
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#0067B8] px-4 py-2.5 text-[13px] text-white">
        Why did margin drop in August?
      </div>
      <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate-700 shadow-sm">
        Gross margin fell{" "}
        <span className="font-semibold text-rose-600">2.1 pts</span> in August —
        freight costs in EMEA rose 14% while prices held. I&apos;ve added a
        narrative visual to the report.
      </div>
      <div className="mt-auto flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-500">
        <MessageSquare className="h-4 w-4" /> Ask about your data…
      </div>
    </Panel>
  );
}

function ControlsVisual() {
  const stages = [
    ["Development", "v2.4", "bg-slate-100 text-slate-700"],
    ["Test", "v2.4", "bg-amber-50 text-amber-800"],
    ["Production", "v2.3", "bg-emerald-50 text-emerald-700"],
  ];
  return (
    <Panel>
      <Head icon={GitBranch} title="Deployment pipeline" tag="Finance" />
      <div className="flex flex-1 items-center gap-2">
        {stages.map(([name, ver, cls], i) => (
          <div key={name} className="flex flex-1 items-center gap-2">
            <div className="flex-1 rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm">
              <p className="text-[12px] font-semibold text-slate-800">{name}</p>
              <span
                className={`mt-2 inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${cls}`}
              >
                {ver}
              </span>
            </div>
            {i < stages.length - 1 && (
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
        <span className="flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-1 text-[#0067B8]">
          <Filter className="h-3.5 w-3.5" /> RLS: 6 roles
        </span>
        <span className="flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1 text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" /> Certified
        </span>
        <span className="flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-slate-700">
          <BarChart3 className="h-3.5 w-3.5" /> 38 reports
        </span>
      </div>
    </Panel>
  );
}

/** In the same order as the Power BI page's benefits array. */
const POWERBI_BENEFIT_VISUALS = [
  <ConnectVisual key="connect" />,
  <GuardrailsVisual key="guardrails" />,
  <EverywhereVisual key="everywhere" />,
  <MeasuresVisual key="measures" />,
  <CopilotVisual key="copilot" />,
  <ControlsVisual key="controls" />,
];

/** BenefitsSection with this product's previews attached (kept client-side). */
export function PowerBIBenefits({ benefits = [], ...props }) {
  return (
    <BenefitsSection
      {...props}
      benefits={benefits.map((b, i) => ({
        ...b,
        visual: POWERBI_BENEFIT_VISUALS[i],
      }))}
    />
  );
}
