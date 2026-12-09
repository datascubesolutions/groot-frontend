// @ts-nocheck
"use client";

/*
 * Code-built illustrations for the industries section (light style).
 * One dashboard frame with several panel types, configured per industry so
 * each shows its own domain (fleet map, OEE gauge, claims funnel, route map…).
 * Accent colours come from CSS variables: --accent (fills) and --accent-dark
 * (text). All figures are illustrative. Sizes to content — nothing can clip.
 */

import { m as motion } from "framer-motion";
import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  Lock,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

const ACC = "var(--accent)";
const ACC_D = "var(--accent-dark)";

/* ─── frame pieces ─────────────────────────────────────────────────────── */

function Frame({
  title,
  status,
  children,
  accent,
  accentDark,
  compact = false,
}) {
  return (
    <div
      aria-hidden="true"
      style={{ "--accent": accent, "--accent-dark": accentDark }}
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_70px_-30px_rgba(15,23,42,0.35)] ${compact ? "compact-visual" : ""}`}
    >
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-200" />
            <span className="h-2 w-2 rounded-full bg-slate-200" />
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: ACC }}
            />
          </span>
          <span className="ml-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-700 sm:text-[11px]">
            {title}
          </span>
        </div>
        <span
          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest"
          style={{ color: ACC_D }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: ACC }}
            />
            <span
              className="relative inline-flex h-1.5 w-1.5 rounded-full"
              style={{ background: ACC }}
            />
          </span>
          {status}
        </span>
      </div>
      <div className="flex flex-col gap-2.5 p-3 sm:gap-3 sm:p-4">
        {children}
      </div>
    </div>
  );
}

function Card({ label, right, children }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200/80 bg-slate-50/60 p-2.5 sm:p-3">
      {(label || right) && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-[10px]">
            {label}
          </span>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

function Kpis({ items }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {items.map((k, i) => (
        <motion.div
          key={k.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.08 }}
          className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm sm:p-3"
        >
          <span className="truncate text-[10px] font-bold uppercase tracking-widest text-slate-500 sm:text-[10px]">
            {k.label}
          </span>
          <span className="mt-1 text-base font-bold leading-none tracking-tight text-slate-900 sm:text-xl xl:text-2xl">
            {k.value}
          </span>
          {k.delta && (
            <span
              className={`mt-1 flex items-center gap-0.5 text-[10px] font-semibold ${k.good === false ? "text-rose-600" : "text-emerald-700"}`}
            >
              {k.up === false ? (
                <TrendingDown className="h-3 w-3" />
              ) : (
                <TrendingUp className="h-3 w-3" />
              )}
              {k.delta}
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ─── panel types ──────────────────────────────────────────────────────── */

function MapPanel({ label, points, legend }) {
  return (
    <Card
      label={label}
      right={
        legend && (
          <span className="text-[10px] font-semibold text-slate-500">
            {legend}
          </span>
        )
      }
    >
      <div className="relative h-28 w-full overflow-hidden rounded-lg bg-white sm:h-36 [.compact-visual_&]:h-24 lg-short:[.compact-visual_&]:h-16">
        <svg
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {[18, 34, 50, 66, 82].map((y, i) => (
            <path
              key={y}
              d={`M0 ${y} C 50 ${y - 10 + i * 2}, 120 ${y + 12}, 200 ${y - 4}`}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.8"
            />
          ))}
          <path
            d="M10 85 L60 60 L110 70 L160 30 L195 40"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        </svg>
        {points.map((p, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.05 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <span className="relative flex h-2.5 w-2.5">
              {p.alert && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
              )}
              <span
                className="relative inline-flex h-2.5 w-2.5 rounded-full ring-2 ring-white"
                style={{
                  background: p.alert ? "#f43f5e" : p.idle ? "#94a3b8" : ACC,
                }}
              />
            </span>
          </motion.span>
        ))}
        <div className="absolute bottom-1.5 left-1.5 flex gap-2 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 shadow-sm">
          <span className="flex items-center gap-1">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: ACC }}
            />
            Active
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
            Idle
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Alert
          </span>
        </div>
      </div>
    </Card>
  );
}

function RoutePanel({ label, stops }) {
  const path = "M10 80 C 40 70, 50 30, 80 35 S 130 75, 150 50 S 180 20, 192 18";
  return (
    <Card
      label={label}
      right={
        <span className="text-[10px] font-semibold" style={{ color: ACC_D }}>
          On schedule
        </span>
      }
    >
      <div className="relative h-28 w-full overflow-hidden rounded-lg bg-white sm:h-36 [.compact-visual_&]:h-24 lg-short:[.compact-visual_&]:h-16">
        <svg
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {[50, 100, 150].map((x) => (
            <line
              key={x}
              x1={x}
              y1="0"
              x2={x}
              y2="100"
              stroke="#f1f5f9"
              strokeWidth="0.6"
            />
          ))}
          {[33, 66].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="200"
              y2={y}
              stroke="#f1f5f9"
              strokeWidth="0.6"
            />
          ))}
          <path
            d={path}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
          <motion.path
            d={path}
            fill="none"
            stroke={ACC}
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0.72 }}
            transition={{ delay: 0.4, duration: 1.4 }}
          />
        </svg>
        {stops.map((s) => (
          <span
            key={s.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            <span
              className="flex h-3 w-3 rounded-full border-2 border-slate-700"
              style={{ background: s.done ? ACC : "#fff" }}
            />
            <span className="absolute left-1/2 top-3.5 -translate-x-1/2 whitespace-nowrap rounded bg-white/90 px-1 text-[10px] font-semibold text-slate-700 shadow-sm">
              {s.name}
            </span>
          </span>
        ))}
      </div>
    </Card>
  );
}

function BarsPanel({ label, bars, labels }) {
  return (
    <Card label={label}>
      <div className="flex h-28 items-end gap-1.5 sm:h-36 [.compact-visual_&]:h-24 lg-short:[.compact-visual_&]:h-16">
        {bars.map((b, i) => (
          <div
            key={i}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1"
          >
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${b}%` }}
              transition={{ delay: 0.4 + i * 0.04, duration: 0.5 }}
              className="w-full rounded-t"
              style={{ background: i === bars.length - 1 ? ACC : "#cbd5e1" }}
            />
            {labels && (
              <span className="text-[10px] font-semibold text-slate-500">
                {labels[i]}
              </span>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

function LinePanel({ label, points, anomalyAt, band }) {
  const w = 200;
  const h = 80;
  const step = w / (points.length - 1);
  const xy = points.map((p, i) => [i * step, h - (p / 100) * h]);
  const d = xy
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const a = anomalyAt != null ? xy[anomalyAt] : null;
  return (
    <Card
      label={label}
      right={
        a && (
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-rose-600">
            <AlertTriangle className="h-3 w-3" />
            Anomaly
          </span>
        )
      }
    >
      <div className="relative h-28 w-full sm:h-36 [.compact-visual_&]:h-24 lg-short:[.compact-visual_&]:h-16">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {band && (
            <rect
              x="0"
              y={h - (band[1] / 100) * h}
              width={w}
              height={((band[1] - band[0]) / 100) * h}
              fill="#f1f5f9"
            />
          )}
          <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={ACC} fillOpacity="0.14" />
          <motion.path
            d={d}
            fill="none"
            stroke={ACC_D}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          />
        </svg>
        {a && (
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(a[0] / w) * 100}%`,
              top: `${(a[1] / h) * 100}%`,
            }}
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-rose-500" />
            </span>
          </span>
        )}
      </div>
    </Card>
  );
}

function ProgressPanel({ label, rows }) {
  return (
    <Card label={label}>
      <div className="flex flex-col gap-2">
        {rows.map(([name, v, tone]) => (
          <div key={name} className="flex flex-col gap-1">
            <div className="flex justify-between text-[10px] font-semibold text-slate-600 sm:text-[10px]">
              <span className="truncate">{name}</span>
              <span>{v}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${v}%` }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="h-full rounded-full"
                style={{
                  background:
                    tone === "warn"
                      ? "#f59e0b"
                      : tone === "bad"
                        ? "#f43f5e"
                        : ACC,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ListPanel({ label, rows }) {
  const icon = {
    ok: (
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: ACC_D }} />
    ),
    alert: <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-500" />,
    lock: <Lock className="h-3.5 w-3.5 shrink-0 text-slate-600" />,
    cert: (
      <BadgeCheck className="h-3.5 w-3.5 shrink-0" style={{ color: ACC_D }} />
    ),
  };
  return (
    <Card label={label}>
      <div className="flex flex-col gap-1.5">
        {rows.map(([text, state]) => (
          <div
            key={text}
            className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white px-2 py-1.5"
          >
            {icon[state]}
            <span className="truncate text-[10px] font-semibold text-slate-700 sm:text-[10px]">
              {text}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function GaugePanel({ label, value, parts }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <Card label={label}>
      <div className="flex items-center gap-3">
        <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
            <circle
              cx="40"
              cy="40"
              r={r}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="8"
            />
            <motion.circle
              cx="40"
              cy="40"
              r={r}
              fill="none"
              stroke={ACC}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              animate={{ strokeDashoffset: c * (1 - value / 100) }}
              transition={{ delay: 0.4, duration: 1 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold leading-none text-slate-900 sm:text-2xl">
              {value}%
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
              OEE
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {parts.map(([n, v]) => (
            <div
              key={n}
              className="flex items-center justify-between border-b border-slate-200 pb-1 text-[10px] font-semibold sm:text-[10px]"
            >
              <span className="text-slate-500">{n}</span>
              <span className="text-slate-900">{v}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function FunnelPanel({ label, steps }) {
  return (
    <Card label={label}>
      <div className="flex flex-col items-center gap-1">
        {steps.map(([name, v, w], i) => {
          const last = i === steps.length - 1;
          return (
            <motion.div
              key={name}
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className={`flex items-center justify-between rounded px-2 py-1.5 text-[10px] font-semibold sm:text-[10px] ${last ? "text-white" : "bg-slate-200/80 text-slate-700"}`}
              style={{ width: `${w}%`, background: last ? ACC_D : undefined }}
            >
              <span className="truncate">{name}</span>
              <span>{v}</span>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}

const PANELS = {
  map: MapPanel,
  route: RoutePanel,
  bars: BarsPanel,
  line: LinePanel,
  progress: ProgressPanel,
  list: ListPanel,
  gauge: GaugePanel,
  funnel: FunnelPanel,
};

function Panel({ spec }) {
  const C = PANELS[spec.type];
  return <C {...spec} />;
}

/* ─── per-industry configurations (illustrative values) ─────────────────── */

const VISUALS = {
  fleet: {
    title: "Fleet Command",
    status: "Telemetry live",
    kpis: [
      { label: "Assets tracked", value: "1,402" },
      { label: "Utilization", value: "81%", delta: "+6 pts" },
      {
        label: "Idle rentals",
        value: "6",
        delta: ">72h",
        up: false,
        good: false,
      },
    ],
    main: {
      type: "map",
      label: "Job sites · equipment",
      legend: "12 sites",
      points: [
        { x: 12, y: 70 },
        { x: 18, y: 62 },
        { x: 26, y: 55, idle: true },
        { x: 34, y: 60 },
        { x: 42, y: 48 },
        { x: 50, y: 52, alert: true },
        { x: 58, y: 40 },
        { x: 64, y: 45 },
        { x: 72, y: 30, idle: true },
        { x: 80, y: 34 },
        { x: 86, y: 25 },
        { x: 90, y: 40 },
        { x: 30, y: 30 },
        { x: 46, y: 24 },
        { x: 68, y: 66 },
      ],
    },
    side: {
      type: "list",
      label: "Alerts",
      rows: [
        ["EX-204 rented · idle 74h", "alert"],
        ["DT-118 harsh braking", "alert"],
        ["Site 7 · margin on track", "ok"],
      ],
    },
  },
  portfolio: {
    title: "Portfolio Overview",
    status: "Updated daily",
    kpis: [
      { label: "Portfolio revenue", value: "$184M", delta: "+11%" },
      { label: "EBITDA margin", value: "18.4%", delta: "+2.1 pts" },
      { label: "ERPs unified", value: "3 → 1" },
    ],
    main: {
      type: "bars",
      label: "EBITDA by portco ($M)",
      bars: [42, 58, 36, 71, 64, 88],
      labels: ["A", "B", "C", "D", "E", "F"],
    },
    side: {
      type: "progress",
      label: "Integration status",
      rows: [
        ["Portco A · live", 100],
        ["Portco B · live", 100],
        ["Portco C · onboarding", 65, "warn"],
      ],
    },
  },
  risk: {
    title: "Risk & Capital",
    status: "Near real-time",
    kpis: [
      { label: "Exposure", value: "$2.4B" },
      { label: "Capital ratio", value: "13.2%", delta: "+0.4 pts" },
      { label: "Batch lag", value: "0h", delta: "was 24h", up: false },
    ],
    main: {
      type: "line",
      label: "Exposure vs limit",
      points: [40, 44, 42, 48, 46, 52, 50, 55, 53, 58, 56, 60],
      band: [0, 75],
    },
    side: {
      type: "list",
      label: "Controls",
      rows: [
        ["PII classified & masked", "lock"],
        ["Purview lineage complete", "ok"],
        ["Row-level security on", "ok"],
      ],
    },
  },
  saas: {
    title: "SaaS Metrics",
    status: "From billing",
    kpis: [
      { label: "ARR", value: "$24.6M", delta: "+32%" },
      { label: "NRR", value: "118%", delta: "+4 pts" },
      { label: "CAC payback", value: "14 mo", delta: "−3 mo", up: false },
    ],
    main: {
      type: "bars",
      label: "ARR by month",
      bars: [44, 48, 52, 55, 60, 64, 69, 74, 80, 88],
      labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O"],
    },
    side: {
      type: "progress",
      label: "Customer health",
      rows: [
        ["Healthy", 72],
        ["At risk", 21, "warn"],
        ["Churn risk", 7, "bad"],
      ],
    },
  },
  oee: {
    title: "Plant Floor",
    status: "IoT streaming",
    kpis: [
      { label: "Line 3 output", value: "1,240", delta: "+4.2%" },
      { label: "Scrap rate", value: "1.8%", delta: "−0.6 pts", up: false },
      { label: "Downtime", value: "22 min", delta: "−41%", up: false },
    ],
    main: {
      type: "gauge",
      label: "Overall equipment effectiveness",
      value: 78,
      parts: [
        ["Availability", 91],
        ["Performance", 89],
        ["Quality", 96],
      ],
    },
    side: {
      type: "progress",
      label: "Lines",
      rows: [
        ["Line 1", 84],
        ["Line 2", 76],
        ["Line 3", 92],
        ["Line 4 · maint.", 38, "warn"],
      ],
    },
  },
  quality: {
    title: "Quality & Production",
    status: "AI monitoring",
    kpis: [
      { label: "First-pass yield", value: "97.6%", delta: "+1.2 pts" },
      { label: "Open CAPAs", value: "4", delta: "−3", up: false },
      { label: "Lots traced", value: "100%" },
    ],
    main: {
      type: "line",
      label: "Seal pressure · Line 2",
      points: [50, 52, 49, 51, 53, 50, 52, 51, 70, 52, 50, 51],
      anomalyAt: 8,
      band: [40, 62],
    },
    side: {
      type: "list",
      label: "Audit trail",
      rows: [
        ["Lot 24-118 → 3,200 devices", "ok"],
        ["NCR-0412 linked to CAPA", "ok"],
        ["Lineage verified (Purview)", "cert"],
      ],
    },
  },
  rcm: {
    title: "Revenue Cycle",
    status: "PHI protected",
    kpis: [
      { label: "Clean claims", value: "94%", delta: "+5 pts" },
      { label: "Denial rate", value: "6.1%", delta: "−2.3 pts", up: false },
      { label: "Days in A/R", value: "38", delta: "−9", up: false },
    ],
    main: {
      type: "funnel",
      label: "Claims · origination to remittance",
      steps: [
        ["Submitted", "12,480", 100],
        ["Accepted", "11,730", 88],
        ["Adjudicated", "11,020", 76],
        ["Paid", "10,610", 64],
      ],
    },
    side: {
      type: "progress",
      label: "Clinic capacity",
      rows: [
        ["North clinic", 86],
        ["Downtown", 94, "warn"],
        ["West", 71],
      ],
    },
  },
  omnichannel: {
    title: "Customer 360",
    status: "Unified",
    kpis: [
      { label: "Avg. CLV", value: "$412", delta: "+18%" },
      { label: "Blended ROAS", value: "3.6x", delta: "+0.4" },
      { label: "Margin / order", value: "$23", delta: "+$4" },
    ],
    main: {
      type: "bars",
      label: "Revenue by channel",
      bars: [62, 48, 35, 28, 76],
      labels: ["Web", "POS", "App", "Mkt", "All"],
    },
    side: {
      type: "progress",
      label: "Identity graph",
      rows: [
        ["Shopify", 98],
        ["In-store POS", 91],
        ["Loyalty", 87],
        ["Support tickets", 74],
      ],
    },
  },
  routes: {
    title: "Network Control",
    status: "Live tracking",
    kpis: [
      { label: "On-time", value: "96.2%", delta: "+3.1 pts" },
      { label: "Cost / mile", value: "$1.84", delta: "−$0.12", up: false },
      { label: "Pick rate", value: "142/h", delta: "+9%" },
    ],
    main: {
      type: "route",
      label: "Route 14 · today",
      stops: [
        { name: "DC", x: 5, y: 80, done: true },
        { name: "Stop 1", x: 40, y: 35, done: true },
        { name: "Stop 2", x: 75, y: 50, done: true },
        { name: "Stop 3", x: 95, y: 18 },
      ],
    },
    side: {
      type: "progress",
      label: "Carrier scorecard",
      rows: [
        ["Carrier A", 97],
        ["Carrier B", 91],
        ["Carrier C", 78, "warn"],
      ],
    },
  },
};

/**
 * Industry illustration.
 * @param {{ variant: string, accent: string, accentDark: string, compact?: boolean }} props
 *   compact — KPIs + main panel only (used in the hub preview).
 */
export function IndustryVisual({
  variant,
  accent,
  accentDark,
  compact = false,
}) {
  const v = VISUALS[variant];
  if (!v) return null;
  return (
    <Frame
      title={v.title}
      status={v.status}
      accent={accent}
      accentDark={accentDark}
      compact={compact}
    >
      <Kpis items={v.kpis} />
      {compact ? (
        <Panel spec={v.main} />
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5 sm:gap-3">
          <div className="sm:col-span-3">
            <Panel spec={v.main} />
          </div>
          <div className="sm:col-span-2">
            <Panel spec={v.side} />
          </div>
        </div>
      )}
    </Frame>
  );
}
