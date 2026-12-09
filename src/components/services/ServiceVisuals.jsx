// @ts-nocheck
"use client";

/*
 * Code-built illustrations for the Decision Intelligence service pages.
 *
 * Replace stock photography with on-brand, crisp UI mockups that show what
 * each service actually delivers. Each page gets two different visuals (hero
 * + CTA). All figures are illustrative; they size to their content (no fixed
 * aspect ratio) so nothing can clip, and are aria-hidden as decoration.
 *
 * Palette: navy #1b2b36, deep green #0A2518, emerald, mint #e6f0eb, #A8D5BA.
 */

import { m as motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Database,
  FileDown,
  FlaskConical,
  GitBranch,
  Lock,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";

const NAVY = "#1b2b36";

/** Shared outer frame matching the theme's double border. */
function Frame({ children, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-2xl relative w-full border border-border bg-white p-2 lg:p-3 ${className}`}
    >
      <div className="rounded-2xl relative w-full overflow-hidden border border-border bg-[#fbfdfc]">
        {children}
      </div>
    </div>
  );
}

/** Window title bar used by the "app" mockups. */
function TitleBar({ title, right }) {
  return (
    <div className="flex items-center justify-between border-b border-border bg-[#1b2b36] px-3 py-2 text-white sm:px-4">
      <div className="flex items-center gap-2">
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="ml-1 text-[10px] font-bold uppercase tracking-[0.2em] sm:text-[11px]">
          {title}
        </span>
      </div>
      {right}
    </div>
  );
}

function LiveDot({ label = "Live" }) {
  return (
    <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </span>
      {label}
    </span>
  );
}

/** Tiny SVG sparkline from a list of 0-100 values. */
function Sparkline({
  points,
  color = "#059669",
  fill = "rgba(5,150,105,0.12)",
}) {
  const w = 100;
  const h = 30;
  const step = w / (points.length - 1);
  const coords = points.map(
    (p, i) => `${(i * step).toFixed(1)},${(h - (p / 100) * h).toFixed(1)}`
  );
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className="h-8 w-full"
    >
      <polygon points={`0,${h} ${coords.join(" ")} ${w},${h}`} fill={fill} />
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ═════════════════════ Executive Analytics ═════════════════════ */

/** Hero: executive overview — three numbers, trend, drill-through path. */
export function ExecDashboardVisual() {
  const kpis = [
    {
      label: "Revenue",
      value: "$12.4M",
      delta: "+8.2%",
      up: true,
      pts: [30, 38, 34, 46, 52, 49, 61, 70, 76],
    },
    {
      label: "Gross Margin",
      value: "41.6%",
      delta: "+1.1 pts",
      up: true,
      pts: [50, 48, 52, 51, 55, 54, 58, 57, 60],
    },
    {
      label: "Cash",
      value: "$3.1M",
      delta: "−2.4%",
      up: false,
      pts: [70, 66, 68, 61, 63, 58, 60, 55, 54],
    },
  ];
  const bars = [48, 62, 55, 70, 66, 78, 74, 88];
  return (
    <Frame>
      <TitleBar
        title="Executive Overview"
        right={<LiveDot label="Refreshed 06:00" />}
      />
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        {/* Drill-through path */}
        <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {["Company", "EMEA", "Top Customers"].map((c, i, a) => (
            <span key={c} className="flex items-center gap-1">
              <span
                className={`rounded px-1.5 py-0.5 ${i === a.length - 1 ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}
              >
                {c}
              </span>
              {i < a.length - 1 && <ChevronRight className="h-3 w-3" />}
            </span>
          ))}
        </div>

        {/* KPI tiles */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.12 }}
              className="rounded-2xl flex flex-col border border-border bg-white p-2 sm:p-3"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-[10px]">
                {k.label}
              </span>
              <span className="mt-1 text-lg font-bold leading-none tracking-tight text-[#1b2b36] sm:text-2xl">
                {k.value}
              </span>
              <span
                className={`mt-1 text-[10px] font-bold ${k.up ? "text-emerald-700" : "text-rose-600"}`}
              >
                {k.delta}
              </span>
              <div className="mt-1">
                <Sparkline
                  points={k.pts}
                  color={k.up ? "#059669" : "#f43f5e"}
                  fill={k.up ? "rgba(5,150,105,0.12)" : "rgba(244,63,94,0.10)"}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trend + regions */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          <div className="rounded-2xl col-span-3 border border-border bg-white p-2 sm:p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-[10px]">
                Revenue vs Plan
              </span>
              <span className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-3 bg-[#1b2b36]" />
                  Actual
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-0.5 w-3 border-t border-dashed border-emerald-500" />
                  Plan
                </span>
              </span>
            </div>
            <div className="relative flex h-20 items-end gap-1.5 sm:h-24">
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <polyline
                  points="0,30 14,27 28,26 42,22 57,20 71,16 85,13 100,9"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              {bars.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${b}%` }}
                  transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
                  className={`flex-1 ${i === bars.length - 1 ? "bg-emerald-500" : "bg-[#1b2b36]"}`}
                />
              ))}
            </div>
          </div>
          <div className="rounded-2xl col-span-2 flex flex-col gap-1.5 border border-border bg-white p-2 sm:p-3">
            <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-[10px]">
              Margin by Region
            </span>
            {[
              ["Americas", 78],
              ["EMEA", 64],
              ["APAC", 86],
            ].map(([r, v]) => (
              <div key={r} className="flex flex-col gap-0.5">
                <div className="flex justify-between text-[10px] font-bold text-slate-600 sm:text-[10px]">
                  <span>{r}</span>
                  <span>{v}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${v}%` }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/** CTA: mobile-first executive view + one-click board export. */
export function ExecMobileVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full max-w-[480px] items-end justify-center gap-4 py-2"
    >
      {/* Phone */}
      <div className="relative w-[46%] min-w-[170px] rounded-[1.75rem] border border-border bg-[#1b2b36] p-1.5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]">
        <div className="overflow-hidden rounded-[1.4rem] bg-[#fbfdfc]">
          <div className="flex items-center justify-between bg-[#0A2518] px-3 py-2 text-white">
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Today
            </span>
            <LiveDot label="Live" />
          </div>
          <div className="flex flex-col gap-1.5 p-2">
            {[
              ["Revenue", "$12.4M", "+8.2%", true],
              ["Margin", "41.6%", "+1.1", true],
              ["Cash", "$3.1M", "−2.4%", false],
            ].map(([l, v, d, up]) => (
              <div
                key={l}
                className="rounded-2xl flex items-center justify-between border border-border bg-white px-2 py-1.5"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    {l}
                  </span>
                  <span className="text-sm font-bold leading-none text-[#1b2b36]">
                    {v}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-bold ${up ? "text-emerald-700" : "text-rose-600"}`}
                >
                  {d}
                </span>
              </div>
            ))}
            <div className="rounded-2xl mt-0.5 flex h-10 items-end gap-1 border border-border bg-white p-1.5">
              {[40, 55, 48, 66, 60, 78, 90].map((b, i) => (
                <div
                  key={i}
                  className={`flex-1 ${i === 6 ? "bg-emerald-500" : "bg-[#1b2b36]"}`}
                  style={{ height: `${b}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Board export card */}
      <div className="mb-4 flex w-[48%] flex-col gap-2">
        <div className="rounded-2xl border border-border bg-white p-3 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center bg-amber-400 text-[#1b2b36]">
              <FileDown className="h-4 w-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1b2b36]">
                Board Pack
              </span>
              <span className="text-[10px] font-semibold text-slate-500">
                12 slides · current data
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="rounded-2xl aspect-[4/3] border border-slate-300 bg-slate-50 p-0.5"
              >
                <div
                  className={`h-1 w-2/3 ${i % 2 ? "bg-emerald-400" : "bg-[#1b2b36]"}`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl flex items-center justify-center gap-2 border border-border bg-[#1b2b36] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
          Export to PowerPoint <ArrowRight className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════ Self-Service Enablement ═══════════════════ */

/** Hero: governed workspace flow Sandbox → Dev → Production on certified data. */
export function GovernanceFlowVisual() {
  const tiers = [
    {
      name: "Sandbox",
      sub: "Learn & explore",
      icon: FlaskConical,
      tone: "bg-amber-50",
      chip: "bg-amber-400",
      items: ["Draft · Pipeline view", "Draft · Margin test"],
    },
    {
      name: "Development",
      sub: "Build & review",
      icon: GitBranch,
      tone: "bg-sky-50",
      chip: "bg-sky-500",
      items: ["Ops Utilization v2", "Regional Sales"],
    },
    {
      name: "Production",
      sub: "Certified only",
      icon: ShieldCheck,
      tone: "bg-emerald-50",
      chip: "bg-emerald-500",
      items: ["Utilization", "Timesheets"],
    },
  ];
  return (
    <Frame>
      <TitleBar
        title="Fabric Workspaces"
        right={
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            Governed
          </span>
        }
      />
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <div className="grid grid-cols-3 items-stretch gap-2 sm:gap-3">
          {tiers.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className={`rounded-2xl relative flex flex-col border border-border ${t.tone} p-2 sm:p-3`}
              >
                <div className="mb-2 flex items-center gap-1.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center ${t.chip} text-white`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[10px] font-bold uppercase tracking-wider text-[#1b2b36] sm:text-[11px]">
                      {t.name}
                    </span>
                    <span className="truncate text-[10px] font-semibold text-slate-600">
                      {t.sub}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {t.items.map((it) => (
                    <div
                      key={it}
                      className="rounded-2xl flex items-center gap-1 border border-slate-300 bg-white px-1.5 py-1"
                    >
                      {t.name === "Production" && (
                        <BadgeCheck className="h-3 w-3 shrink-0 text-emerald-600" />
                      )}
                      <span className="truncate text-[10px] font-bold text-slate-700 sm:text-[10px]">
                        {it}
                      </span>
                    </div>
                  ))}
                </div>
                {i < 2 && (
                  <span className="absolute -right-[13px] top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white sm:flex">
                    <ArrowRight className="h-3 w-3 text-[#1b2b36]" />
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Approval gate */}
        <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-[10px]">
          <span className="h-px flex-1 bg-slate-300" />
          <Lock className="h-3 w-3" /> Approval required to publish
          <span className="h-px flex-1 bg-slate-300" />
        </div>

        {/* Certified dataset foundation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="rounded-2xl flex items-center gap-3 border border-border bg-[#0A2518] p-2.5 text-white sm:p-3"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-emerald-500">
            <Database className="h-4 w-4" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
              Certified Dataset Foundation
            </span>
            <span className="truncate text-[11px] font-semibold text-white/80">
              Every workspace builds on the same trusted models
            </span>
          </div>
          <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-400" />
        </motion.div>
      </div>
    </Frame>
  );
}

/** CTA: certified dataset catalog users search before building. */
export function DatasetCatalogVisual() {
  const rows = [
    {
      name: "Operations · Utilization",
      owner: "Data Team",
      certified: true,
      uses: 42,
    },
    {
      name: "Finance · Timesheets",
      owner: "Data Team",
      certified: true,
      uses: 31,
    },
    { name: "Sales · Pipeline", owner: "Data Team", certified: true, uses: 27 },
    {
      name: "My copy of Sales (2)",
      owner: "Personal",
      certified: false,
      uses: 1,
    },
  ];
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl w-full max-w-[480px] border border-border bg-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
    >
      <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
        <Search className="h-4 w-4 text-slate-400" />
        <span className="text-xs font-semibold text-slate-500">
          Find certified data…
        </span>
        <span className="ml-auto bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
          Certified
        </span>
      </div>
      <div className="divide-y divide-slate-200">
        {rows.map((r) => (
          <div
            key={r.name}
            className={`flex items-center gap-3 px-3 py-2.5 ${r.certified ? "" : "bg-slate-50"}`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center ${r.certified ? "bg-[#0A2518] text-emerald-300" : "bg-slate-200 text-slate-500"}`}
            >
              <Database className="h-3.5 w-3.5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-xs font-bold text-[#1b2b36]">
                {r.name}
              </span>
              <span className="text-[10px] font-semibold text-slate-500">
                {r.owner} · {r.uses} {r.uses === 1 ? "report" : "reports"}
              </span>
            </div>
            {r.certified ? (
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                <BadgeCheck className="h-4 w-4" /> Certified
              </span>
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
                Not endorsed
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════ Semantic Modeling ═════════════════════ */

/** Hero: star schema — fact table in the centre, dimensions around it. */
export function StarSchemaVisual() {
  const dims = [
    {
      name: "Dim_Date",
      cols: ["DateKey", "Month", "Fiscal Qtr"],
      pos: "left-[3%] top-[6%]",
    },
    {
      name: "Dim_Customer",
      cols: ["CustomerKey", "Segment", "Region"],
      pos: "right-[3%] top-[6%]",
    },
    {
      name: "Dim_Product",
      cols: ["ProductKey", "Category", "Brand"],
      pos: "left-[3%] bottom-[6%]",
    },
    {
      name: "Dim_Region",
      cols: ["RegionKey", "Country", "Manager"],
      pos: "right-[3%] bottom-[6%]",
    },
  ];
  return (
    <Frame>
      <TitleBar
        title="Sales Model · Star Schema"
        right={
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            Direct Lake
          </span>
        }
      />
      <div className="relative h-[300px] w-full bg-[radial-gradient(circle,#cbd5e1_1px,transparent_1px)] bg-[size:16px_16px] sm:h-[360px] xl:h-[400px]">
        {/* Relationship lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {[
            [22, 22],
            [78, 22],
            [22, 78],
            [78, 78],
          ].map(([x, y], i) => (
            <motion.line
              key={i}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke={NAVY}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="5 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
            />
          ))}
        </svg>

        {/* Dimensions */}
        {dims.map((d, i) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className={`rounded-2xl absolute ${d.pos} w-[38%] max-w-[170px] border border-border bg-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]`}
          >
            <div className="bg-sky-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1b2b36] sm:text-[10px]">
              {d.name}
            </div>
            <div className="flex flex-col px-2 py-1">
              {d.cols.map((c, j) => (
                <span
                  key={c}
                  className={`truncate text-[10px] sm:text-[10px] ${j === 0 ? "font-black text-[#1b2b36]" : "font-semibold text-slate-500"}`}
                >
                  {j === 0 && (
                    <span className="mr-1 bg-amber-300 px-0.5 text-[10px] font-bold text-[#1b2b36]">
                      PK
                    </span>
                  )}
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Fact table — centred by a static wrapper (framer's transform would override translate classes) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
            className="rounded-2xl relative z-10 w-[40%] max-w-[190px] border border-border bg-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
          >
            <div className="flex items-center gap-1.5 bg-[#0A2518] px-2 py-1.5 text-white">
              <Star className="h-3 w-3 fill-emerald-400 text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider sm:text-[11px]">
                Fact_Sales
              </span>
            </div>
            <div className="flex flex-col px-2 py-1.5">
              {["DateKey", "CustomerKey", "ProductKey", "RegionKey"].map(
                (c) => (
                  <span
                    key={c}
                    className="truncate text-[10px] font-semibold text-slate-600 sm:text-[10px]"
                  >
                    {c} <span className="text-emerald-700">∞</span>
                  </span>
                )
              )}
              <span className="mt-1 border-t border-slate-200 pt-1 text-[10px] font-bold text-[#1b2b36] sm:text-[10px]">
                Σ NetRevenue
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </Frame>
  );
}

/** CTA: one canonical measure definition, reused everywhere, secured by RLS. */
export function MeasureDefinitionVisual() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full max-w-[480px] flex-col gap-3"
    >
      <div className="rounded-2xl border border-border bg-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]">
        <div className="flex items-center justify-between border-b border-border bg-[#0A2518] px-3 py-2 text-white">
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Measure · Revenue
          </span>
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            <BadgeCheck className="h-3.5 w-3.5" /> Certified
          </span>
        </div>
        <pre className="overflow-hidden whitespace-pre-wrap bg-[#fbfdfc] px-3 py-3 font-mono text-[11px] leading-relaxed text-[#1b2b36]">
          <span className="text-sky-700">Revenue</span> ={"\n"}
          {"  "}
          <span className="text-emerald-700">CALCULATE</span>({"\n"}
          {"    "}
          <span className="text-emerald-700">SUM</span>(Fact_Sales[NetRevenue]),
          {"\n"}
          {"    "}Fact_Sales[Status] ={" "}
          <span className="text-amber-700">&quot;Invoiced&quot;</span>
          {"\n"}
          {"  "})
        </pre>
        <div className="flex items-center justify-between border-t border-border px-3 py-2">
          <span className="text-[10px] font-bold text-slate-500">
            Used by every report
          </span>
          <span className="flex -space-x-1.5">
            {[
              "bg-emerald-500",
              "bg-sky-500",
              "bg-amber-400",
              "bg-violet-500",
              "bg-[#1b2b36]",
            ].map((c) => (
              <span
                key={c}
                className={`h-5 w-5 rounded-full border border-white/20 ${c}`}
              />
            ))}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#1b2b36]">
          <Lock className="h-3 w-3" /> RLS roles
        </span>
        {[
          "Sales Rep · own accounts",
          "Regional Mgr · region",
          "Executive · all",
        ].map((r) => (
          <span
            key={r}
            className="rounded-2xl border border-border bg-white px-2 py-1 text-[10px] font-bold text-[#1b2b36]"
          >
            {r}
          </span>
        ))}
      </div>
    </div>
  );
}
