// @ts-nocheck
"use client";

/*
 * Purview page: hero, capability band and benefit previews.
 * Same structure as FabricHero (eyebrow pill → two-line headline with the
 * blue accent line → lead → two CTAs → trust row) so the Microsoft pages
 * read as one family. The illustration is a Purview-style Data Map.
 */

import { Button } from "@/components/ui/Button";
import { m as motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cloud,
  Database,
  FileKey,
  GitBranch,
  Network,
  ScanSearch,
  Search,
  ShieldAlert,
  ShieldCheck,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { HERO_BTN_PRIMARY, HERO_BTN_SECONDARY } from "./styles";
import { HeroStack } from "./TechStackStrip";
import { BenefitsSection } from "./BenefitsSection";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const LABELS = {
  "Highly confidential": "bg-rose-50 text-rose-700 ring-rose-200",
  Confidential: "bg-amber-50 text-amber-800 ring-amber-200",
  General: "bg-slate-100 text-slate-700 ring-slate-200",
};

function LabelChip({ label }) {
  return (
    <span
      className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ${LABELS[label]}`}
    >
      {label}
    </span>
  );
}

/* ─── Hero illustration: Data Map ──────────────────────────────────────── */

const SOURCES = [
  [Database, "SQL Server", "On-prem"],
  [Cloud, "Salesforce", "SaaS"],
  [Database, "ADLS Gen2", "Azure"],
  [Database, "SAP S/4", "ERP"],
];
const ASSETS = [
  ["Customer_PII", "Highly confidential"],
  ["Payroll_2025", "Confidential"],
  ["Revenue report", "General"],
];

function DataMap() {
  return (
    <div className="relative w-full" aria-hidden="true">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.25)]">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0067B8] ring-1 ring-blue-100">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14px] font-semibold leading-tight text-slate-900">
                Data Map
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Microsoft Purview · Last scan 2h ago
              </p>
            </div>
          </div>
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
            52 sources scanned
          </span>
        </div>

        <div className="space-y-4 p-5 lg-short:space-y-3 lg-short:p-4">
          {/* Sources → catalog → classified assets */}
          <div className="grid grid-cols-[1fr_auto_1.05fr_auto_1.25fr] items-center gap-2.5">
            <ul className="space-y-2">
              {SOURCES.map(([Icon, name, kind], i) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 shadow-sm"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <span className="min-w-0">
                    <span className="block truncate text-[12px] font-semibold text-slate-800">
                      {name}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      {kind}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ul>

            <ArrowRight className="h-4 w-4 text-slate-400" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="rounded-xl border-2 border-[#0067B8]/30 bg-blue-50/70 px-3 py-4 text-center"
            >
              <BookOpen className="mx-auto mb-1.5 h-5 w-5 text-[#0067B8]" />
              <p className="text-[12px] font-semibold text-slate-900">
                Unified Catalog
              </p>
              <p className="mt-2 text-[18px] font-bold tabular-nums leading-none text-slate-900">
                12,480
              </p>
              <p className="text-[10px] font-medium text-slate-500">assets</p>
              <p className="mt-2 text-[12px] font-bold tabular-nums text-[#0067B8]">
                1,104
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                classified
              </p>
            </motion.div>

            <ArrowRight className="h-4 w-4 text-slate-400" />

            <ul className="space-y-2">
              {ASSETS.map(([name, label], i) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 shadow-sm"
                >
                  <p className="mb-1 truncate font-mono text-[11px] font-semibold text-slate-800">
                    {name}
                  </p>
                  <LabelChip label={label} />
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Lineage strip */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <GitBranch className="h-3.5 w-3.5" /> Lineage · Revenue report
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
              {["SAP S/4", "Lakehouse", "Semantic model", "Revenue report"].map(
                (n, i, arr) => (
                  <span key={n} className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate rounded-md border border-slate-200 bg-white px-2 py-1">
                      {n}
                    </span>
                    {i < arr.length - 1 && (
                      <ArrowRight className="h-3 w-3 shrink-0 text-slate-400" />
                    )}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating: PII detection */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="absolute -right-4 -top-5 hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg md:flex"
      >
        <ShieldAlert className="h-4 w-4 text-rose-600" />
        <p className="text-[12px] font-semibold text-slate-800">
          PII detected{" "}
          <span className="text-slate-500">· 3 columns auto-labeled</span>
        </p>
      </motion.div>

      {/* Floating: audit readiness */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="absolute -bottom-6 right-8 hidden w-[230px] rounded-xl border border-emerald-100 bg-white px-4 py-3 shadow-lg md:block lg-short:-bottom-4"
      >
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Audit
            readiness
          </p>
          <p className="text-[13px] font-bold tabular-nums text-emerald-700">
            98%
          </p>
        </div>
        <div className="h-1.5 rounded-full bg-slate-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "98%" }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="h-full rounded-full bg-emerald-500"
          />
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Hero ──────────────────────────────────────────────────────────────── */

export function PurviewHero({ stack } = {}) {
  return (
    <section className="relative flex w-full flex-col justify-center overflow-hidden bg-[#E7EDF4] bg-[linear-gradient(135deg,#E3EEFA_0%,#F3F7FC_45%,#E6EEFA_100%)] py-14 font-sans lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10 lg-short:py-6">
      <div className="pointer-events-none absolute right-0 top-0 h-[700px] w-[700px] -translate-y-1/3 translate-x-1/4 rounded-full bg-blue-100/50 blur-3xl" />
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
                src="/svg/microsoft-purview-seeklogo.svg"
                alt=""
                className="h-4 w-4 object-contain"
              />
              Microsoft Purview · Data Governance & Compliance
            </motion.p>

            <motion.h1
              variants={fadeIn}
              className="mb-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-[#1d2d34] sm:text-[3.5rem] lg:text-[clamp(3rem,4.6vw,4.1rem)] lg-short:mb-4 lg-short:text-[3rem]"
            >
              <span className="sr-only">
                Microsoft Purview implementation:{" "}
              </span>
              Govern every
              <br />
              <span className="text-[#0067B8]">data asset.</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mb-8 max-w-[620px] text-[17px] leading-[1.6] text-[#1b2b36] sm:text-lg lg:text-[1.3rem] 2xl:text-[1.4rem] lg-short:mb-6 lg-short:text-[1.05rem]"
            >
              Data governance that gets used. Discovery, lineage,
              classification, and policy — across your entire data estate with{" "}
              <strong className="font-bold text-[#1b2b36]">
                Microsoft Purview
              </strong>
              .{" "}
              <strong className="font-bold text-[#1b2b36]">
                Audit-ready by default.
              </strong>
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Button asChild className={HERO_BTN_PRIMARY}>
                <Link href="/contact?service=purview-assessment">
                  Get a Governance Assessment{" "}
                  <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className={HERO_BTN_SECONDARY}>
                <a href="#why-purview">Explore Microsoft Purview</a>
              </Button>
            </motion.div>

            <motion.ul
              variants={fadeIn}
              className="mt-10 grid max-w-2xl grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 lg-short:mt-7 lg-short:pt-5"
            >
              {[
                [Network, "One Data Map across 100+ source types"],
                [Tag, "Automatic PII classification & labels"],
                [GitBranch, "Lineage from source to report"],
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
              <DataMap />
            </div>
          </motion.div>
        </div>
        {stack && <HeroStack page={stack} />}
      </div>
    </section>
  );
}

/* ─── Capability band (mirrors FabricWorkloads) ────────────────────────── */

const CAPS = [
  [Network, "Data Map"],
  [BookOpen, "Unified Catalog"],
  [GitBranch, "Data Lineage"],
  [Tag, "Sensitivity Labels"],
  [FileKey, "Access Policies"],
  [Activity, "Data Quality"],
];

export function PurviewCapabilities() {
  return (
    <section
      aria-labelledby="purview-caps"
      className="border-y border-[#0067B8]/10 bg-gradient-to-r from-[#F4F8FD] via-white to-[#EEF5FC] py-8"
    >
      <div className="container mx-auto max-w-[1320px] px-6 sm:px-8">
        <h2
          id="purview-caps"
          className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#0067B8]"
        >
          Unified data governance
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CAPS.map(([Icon, name]) => (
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

function MapVisual() {
  const src = [
    ["Azure SQL", "Scanned", true],
    ["ADLS Gen2", "Scanned", true],
    ["AWS S3", "Scanned", true],
    ["Salesforce", "Scanned", true],
    ["Oracle (on-prem)", "Scanning…", false],
    ["Google BigQuery", "Scheduled", false],
  ];
  return (
    <Panel>
      <Head icon={Network} title="Registered sources" tag="52 total" />
      <div className="grid flex-1 grid-cols-2 gap-2">
        {src.map(([n, s, ok]) => (
          <div
            key={n}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm"
          >
            <span className="text-[12px] font-semibold text-slate-800">
              {n}
            </span>
            <span
              className={`text-[11px] font-semibold ${ok ? "text-emerald-700" : "text-amber-700"}`}
            >
              {s}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function CatalogVisual() {
  return (
    <Panel>
      <Head icon={Search} title="Unified Catalog" />
      <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-800">
        <Search className="h-4 w-4 text-slate-500" /> active customers
      </div>
      <div className="flex-1 space-y-2">
        {[
          ["Gold.dim_customer", "Sales · Owner: J. Patel", "Certified"],
          [
            "Customer 360 (semantic model)",
            "Marketing · Owner: A. Ruiz",
            "Certified",
          ],
          ["crm.contacts_raw", "Bronze · Owner: Data Eng", "Raw"],
        ].map(([n, meta, tag], i) => (
          <div
            key={n}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-slate-800">
                {n}
              </p>
              <p className="text-[11px] text-slate-500">{meta}</p>
            </div>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${i < 2 ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
            >
              {tag}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function LineageVisual() {
  const nodes = ["SAP S/4", "Bronze", "Silver", "Gold", "Revenue report"];
  return (
    <Panel>
      <Head icon={GitBranch} title="Lineage" tag="Auto-updated" />
      <div className="flex flex-1 items-center gap-1.5">
        {nodes.map((n, i) => (
          <div key={n} className="flex flex-1 items-center gap-1.5">
            <div
              className={`flex-1 rounded-lg border px-2 py-3 text-center text-[11px] font-semibold ${i === nodes.length - 1 ? "border-[#0067B8]/40 bg-blue-50 text-[#0067B8]" : "border-slate-200 bg-white text-slate-700"}`}
            >
              {n}
            </div>
            {i < nodes.length - 1 && (
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            )}
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] font-medium text-amber-900">
        Impact: changing{" "}
        <span className="font-mono font-semibold">sap.bseg</span> affects 3
        tables and 7 reports.
      </div>
    </Panel>
  );
}

function SensitiveVisual() {
  const rows = [
    ["customers.email", "Email address", "Highly confidential"],
    ["payroll.salary", "Financial", "Confidential"],
    ["patients.dob", "Health (PHI)", "Highly confidential"],
    ["products.sku", "—", "General"],
  ];
  return (
    <Panel>
      <Head icon={ShieldAlert} title="Classification results" tag="Auto" />
      <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {rows.map(([col, cls, label]) => (
          <div
            key={col}
            className="grid grid-cols-[1.2fr_1fr_auto] items-center gap-2 border-b border-slate-100 px-3 py-2 last:border-0"
          >
            <span className="truncate font-mono text-[11px] font-semibold text-slate-800">
              {col}
            </span>
            <span className="truncate text-[11px] text-slate-600">{cls}</span>
            <LabelChip label={label} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

function PolicyVisual() {
  return (
    <Panel>
      <Head icon={FileKey} title="Access policy" tag="Enforced" />
      <div className="flex-1 space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-[12px]">
        {[
          ["Applies to", "Assets labeled Highly confidential"],
          ["Allow", "Finance-Analysts (read)"],
          ["Deny", "Everyone else"],
          ["Enforced at", "Azure SQL · ADLS · Fabric"],
        ].map(([k, v]) => (
          <div key={k} className="flex gap-3">
            <span className="w-24 shrink-0 font-semibold text-slate-500">
              {k}
            </span>
            <span className="font-medium text-slate-800">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[12px] font-semibold text-emerald-700">
        <CheckCircle2 className="h-4 w-4" /> Same rule in every system
      </div>
    </Panel>
  );
}

function QualityVisual() {
  const dims = [
    ["Completeness", 97],
    ["Accuracy", 92],
    ["Timeliness", 88],
    ["Uniqueness", 99],
  ];
  return (
    <Panel>
      <Head
        icon={Activity}
        title="Data quality · Gold.dim_customer"
        tag="94 / 100"
      />
      <div className="flex flex-1 flex-col justify-center space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        {dims.map(([d, v]) => (
          <div key={d}>
            <div className="mb-1 flex justify-between text-[12px] font-semibold">
              <span className="text-slate-700">{d}</span>
              <span className="tabular-nums text-slate-900">{v}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${v >= 95 ? "bg-emerald-500" : v >= 90 ? "bg-[#0067B8]" : "bg-amber-500"}`}
                style={{ width: `${v}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="flex items-center gap-2 text-[12px] font-medium text-slate-600">
        <ScanSearch className="h-4 w-4 text-slate-500" /> Profiled nightly ·
        owner notified on drops
      </p>
    </Panel>
  );
}

/** In the same order as the Purview page's benefits array. */
const PURVIEW_BENEFIT_VISUALS = [
  <MapVisual key="map" />,
  <CatalogVisual key="catalog" />,
  <LineageVisual key="lineage" />,
  <SensitiveVisual key="sensitive" />,
  <PolicyVisual key="policy" />,
  <QualityVisual key="quality" />,
];

/** BenefitsSection with this product's previews attached (kept client-side). */
export function PurviewBenefits({ benefits = [], ...props }) {
  return (
    <BenefitsSection
      {...props}
      benefits={benefits.map((b, i) => ({
        ...b,
        visual: PURVIEW_BENEFIT_VISUALS[i],
      }))}
    />
  );
}
