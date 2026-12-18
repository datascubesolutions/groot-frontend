// @ts-nocheck
"use client";

/*
 * Microsoft Fabric hero.
 *
 * - Fits one desktop viewport (min-h, never a fixed height → nothing clips).
 * - The layered "Gold / Governance / OneLake" illustration is a single SVG
 *   (isometric slabs with light/side/shadow faces) instead of ~220 stacked
 *   3D-transformed divs: crisp, high-contrast and cheap to render.
 * - "Data Sources" sits in normal flow under the illustration.
 * - The workloads strip is a separate band (FabricWorkloads) below the hero.
 */

import { Button } from "@/components/ui/Button";
import { m as motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Factory,
  Layers,
  PieChart,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Link from "@/components/ui/AppLink";
import { HERO_BTN_PRIMARY, HERO_BTN_SECONDARY } from "./styles";
import { HeroStack } from "./TechStackStrip";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ─── Isometric illustration ───────────────────────────────────────────── */

/*
 * Geometry (viewBox 560 × 600). Layers are spaced so each layer's icon
 * clears the slab above it with a margin:
 *   slab extent  = cy − H … cy + H + T      (top point … bottom edge)
 *   icon height  ≤ 62 above the slab centre
 *   spacing 180  > (H + T) + 62 + 16 margin
 */
const W = 150; // slab half-width
const H = 75; // slab half-height (2:1 isometric)
const T = 22; // slab thickness
const CX = 172;
const GAP = 180;
const LAYERS = { gold: 100, gov: 100 + GAP, lake: 100 + GAP * 2 };

/*
 * Rounded slab: a rounded square (side A, corner radius R) projected to
 * isometric (rotate 45°, squash Y by half), extruded by T. Points are computed
 * in screen space so the side faces can use a left-light / right-dark split.
 */
const A = W * Math.SQRT2; // square side that projects to half-width W
const R = 30; // corner radius (matches the original rounded slabs)

function isoRounded(cy) {
  const h = A / 2 - R;
  const corners = [
    [h, h, 0],
    [-h, h, 90],
    [-h, -h, 180],
    [h, -h, 270],
  ];
  const pts = [];
  for (const [cx0, cy0, start] of corners) {
    for (let k = 0; k <= 8; k++) {
      const t = ((start + (k * 90) / 8) * Math.PI) / 180;
      const x = cx0 + R * Math.cos(t);
      const y = cy0 + R * Math.sin(t);
      // rotate 45°, then squash vertically
      pts.push([CX + (x - y) / Math.SQRT2, cy + ((x + y) / Math.SQRT2) * 0.5]);
    }
  }
  return pts;
}

/** Visible side of the extrusion: the front half of the outline plus its copy T lower. */
function sideOutline(pts) {
  const n = pts.length;
  let iMin = 0;
  let iMax = 0;
  pts.forEach(([x], i) => {
    if (x < pts[iMin][0]) iMin = i;
    if (x > pts[iMax][0]) iMax = i;
  });
  // walk from left-most to right-most through the lowest (front) points
  const walk = (dir) => {
    const out = [];
    for (let i = iMin; ; i = (i + dir + n) % n) {
      out.push(pts[i]);
      if (i === iMax) break;
    }
    return out;
  };
  const a = walk(1);
  const b = walk(-1);
  const front =
    Math.max(...a.map((p) => p[1])) >= Math.max(...b.map((p) => p[1])) ? a : b;
  return [
    ...front,
    ...front
      .slice()
      .reverse()
      .map(([x, y]) => [x, y + T]),
  ];
}

const fmt = (pts) =>
  pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** Rounded isometric slab: shaded extrusion + gradient top face. */
function Slab({ cy, id, top, left, right, edge }) {
  const pts = isoRounded(cy);
  return (
    <g>
      <defs>
        <linearGradient id={`top-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={top[0]} />
          <stop offset="100%" stopColor={top[1]} />
        </linearGradient>
        {/* side faces: lighter on the left, darker on the right */}
        <linearGradient
          id={`side-${id}`}
          gradientUnits="userSpaceOnUse"
          x1={CX - W}
          y1="0"
          x2={CX + W}
          y2="0"
        >
          <stop offset="0%" stopColor={left} />
          <stop offset="48%" stopColor={left} />
          <stop offset="52%" stopColor={right} />
          <stop offset="100%" stopColor={right} />
        </linearGradient>
      </defs>
      {/* extrusion: front outline (left-most → bottom → right-most) joined to
          the same outline shifted down by T — one shape, no seams */}
      <polygon points={fmt(sideOutline(pts))} fill={`url(#side-${id})`} />
      <polygon
        points={fmt(pts)}
        fill={`url(#top-${id})`}
        stroke={edge}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* sheen */}
      <polygon
        points={fmt(
          isoRounded(cy).map(([x, y]) => [
            CX + (x - CX) * 0.88,
            cy + (y - cy) * 0.88 - 3,
          ])
        )}
        fill="white"
        opacity="0.10"
      />
    </g>
  );
}

/** Small rounded bar (cylinder) for the chart on the Gold slab. */
function Bar({ x, y, r, h }) {
  const ry = r / 2;
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={r + 3}
        ry={ry + 1.5}
        fill="#78350f"
        opacity="0.25"
      />
      <path
        d={`M${x - r} ${y - h} L${x - r} ${y} A${r} ${ry} 0 0 0 ${x + r} ${y} L${x + r} ${y - h} Z`}
        fill="url(#bar-side)"
      />
      <ellipse
        cx={x}
        cy={y - h}
        rx={r}
        ry={ry}
        fill="#fde68a"
        stroke="#fef3c7"
        strokeWidth="1"
      />
    </g>
  );
}

function Label({ y, color, title, sub }) {
  return (
    <g transform={`translate(${CX + W + 36} ${y})`}>
      <line
        x1="-24"
        y1="-4"
        x2="-6"
        y2="-4"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <rect x="0" y="-18" width="4" height="19" rx="2" fill={color} />
      <text
        x="13"
        y="-3"
        fontSize="17"
        fontWeight="800"
        letterSpacing="1.8"
        fill={color}
      >
        {title}
      </text>
      <text x="13" y="20" fontSize="15" fontWeight="500" fill="#475569">
        {sub}
      </text>
    </g>
  );
}

function FabricStack() {
  const { gold: gy, gov: by, lake: oy } = LAYERS;
  return (
    <svg
      viewBox="0 0 610 620"
      role="img"
      aria-labelledby="fabric-stack-title"
      className="h-auto w-full"
      style={{ fontFamily: "inherit" }}
    >
      <title id="fabric-stack-title">
        Microsoft Fabric layers: OneLake data foundation, governance, and
        gold-layer analytics. Data sources: Azure, SAP, Snowflake, Salesforce
      </title>

      {/* ground shadow */}
      <ellipse
        cx={CX}
        cy={oy + H + T + 20}
        rx="172"
        ry="24"
        fill="#1d2d34"
        opacity="0.09"
      />

      {/* connectors (corners + centre) */}
      {[CX - W + 20, CX + W - 20].map((x) => (
        <line
          key={x}
          x1={x}
          y1={gy + 12}
          x2={x}
          y2={oy + 12}
          stroke="#94a3b8"
          strokeWidth="1.25"
          strokeDasharray="4 6"
          opacity="0.6"
        />
      ))}

      {/* OneLake (bottom): database cylinder */}
      <Slab
        cy={oy}
        id="lake"
        top={["#34d399", "#059669"]}
        left="#047857"
        right="#065f46"
        edge="#6ee7b7"
      />
      <g>
        <ellipse
          cx={CX}
          cy={oy + 2}
          rx="44"
          ry="22"
          fill="#022c22"
          opacity="0.30"
        />
        <path
          d={`M${CX - 38} ${oy - 46} L${CX - 38} ${oy - 2} A38 19 0 0 0 ${CX + 38} ${oy - 2} L${CX + 38} ${oy - 46} Z`}
          fill="#065f46"
        />
        <path
          d={`M${CX - 38} ${oy - 31} A38 19 0 0 0 ${CX + 38} ${oy - 31}`}
          fill="none"
          stroke="#a7f3d0"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <path
          d={`M${CX - 38} ${oy - 16} A38 19 0 0 0 ${CX + 38} ${oy - 16}`}
          fill="none"
          stroke="#a7f3d0"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <ellipse
          cx={CX}
          cy={oy - 46}
          rx="38"
          ry="19"
          fill="#34d399"
          stroke="#d1fae5"
          strokeWidth="1.5"
        />
      </g>

      {/* Governance (middle): shield */}
      <Slab
        cy={by}
        id="gov"
        top={["#60a5fa", "#1d4ed8"]}
        left="#1e40af"
        right="#1e3a8a"
        edge="#93c5fd"
      />
      <g transform={`translate(${CX} ${by - 18})`}>
        <ellipse cx="0" cy="28" rx="34" ry="12" fill="#172554" opacity="0.3" />
        <path
          d="M0 -40 L30 -29 V-6 C30 12 17 23 0 30 C-17 23 -30 12 -30 -6 V-29 Z"
          fill="#ffffff"
          stroke="#1e3a8a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M0 -32 L23 -24 V-6 C23 8 13 17 0 22 Z" fill="#dbeafe" />
        <path
          d="M-11 -5 L-3 3 L12 -12"
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Gold (top): bar chart */}
      <Slab
        cy={gy}
        id="gold"
        top={["#fcd34d", "#f59e0b"]}
        left="#d97706"
        right="#b45309"
        edge="#fde68a"
      />
      <defs>
        <linearGradient id="bar-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>
      <Bar x={CX - 48} y={gy + 22} r={13} h={20} />
      <Bar x={CX} y={gy + 3} r={13} h={36} />
      <Bar x={CX + 48} y={gy - 16} r={13} h={50} />

      <Label
        y={gy + 8}
        color="#b45309"
        title="GOLD LAYER"
        sub="Board-ready analytics"
      />
      <Label
        y={by + 8}
        color="#1d4ed8"
        title="GOVERNANCE"
        sub="Security, lineage & compliance"
      />
      <Label
        y={oy + 8}
        color="#047857"
        title="ONELAKE"
        sub="Unified data foundation"
      />

      {/* Data sources card — in the free corner below the OneLake label */}
      <defs>
        <filter id="card-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="8"
            floodColor="#1d2d34"
            floodOpacity="0.12"
          />
        </filter>
      </defs>
      <g transform="translate(372 522)">
        <rect
          width="228"
          height="86"
          rx="16"
          fill="#ffffff"
          stroke="#e2e8f0"
          filter="url(#card-shadow)"
        />
        <text
          x="18"
          y="26"
          fontSize="11"
          fontWeight="800"
          letterSpacing="1.8"
          fill="#0067B8"
        >
          DATA SOURCES
        </text>
        {SOURCES.map((src, i) => (
          <g
            key={src}
            transform={`translate(${18 + (i % 2) * 104} ${50 + Math.floor(i / 2) * 22})`}
          >
            <image
              href={SOURCE_LOGOS[src]}
              x="-2"
              y="-13"
              width="16"
              height="16"
              preserveAspectRatio={
                src === "Snowflake" ? "xMinYMid slice" : "xMidYMid meet"
              }
            />
            <text x="20" y="0" fontSize="14" fontWeight="600" fill="#334155">
              {src}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

const SOURCES = ["Azure", "SAP", "Snowflake", "Salesforce"];
// Real marks for each source (Snowflake's file is a wordmark; the slice above
// crops it to just the snowflake symbol).
const SOURCE_LOGOS = {
  Azure: "/svg/azure-2.svg",
  SAP: "/sap-com-brandmark.svg",
  Snowflake: "/svg/snowflake.png",
  Salesforce: "/salesforce-com-logo.svg",
};

/* ─── Hero ─────────────────────────────────────────────────────────────── */

export function FabricHero({ stack } = {}) {
  return (
    <section className="relative flex w-full flex-col justify-center overflow-hidden bg-[#E7EDF4] bg-[linear-gradient(135deg,#E3EEFA_0%,#F3F7FC_45%,#E6EEFA_100%)] py-14 font-sans lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-10 lg-short:py-6">
      <div className="pointer-events-none absolute right-0 top-0 h-[700px] w-[700px] -translate-y-1/3 translate-x-1/4 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* ── Text ── */}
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
              className="mb-5 inline-flex items-center gap-2 self-start rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0067B8] shadow-sm lg-short:mb-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/svg/fabric_48_color.svg"
                alt=""
                className="h-4 w-4 object-contain"
              />
              Microsoft Fabric · Enterprise Data Modernization
            </motion.p>

            <motion.h1
              variants={fadeIn}
              className="mb-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-[#1d2d34] sm:text-[3.5rem] lg:text-[clamp(3rem,4.6vw,4.1rem)] lg-short:mb-4 lg-short:text-[3rem]"
            >
              <span className="sr-only">Microsoft Fabric implementation: </span>
              Unify your data.
              <br />
              <span className="text-[#0067B8]">Unlock real impact.</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mb-8 max-w-[620px] text-[17px] leading-[1.6] text-[#1b2b36] sm:text-lg lg:text-[1.3rem] 2xl:text-[1.4rem] lg-short:mb-6 lg-short:text-[1.05rem]"
            >
              Move from data silos to{" "}
              <strong className="font-bold text-[#1b2b36]">
                a unified, secure, and intelligent foundation
              </strong>{" "}
              with Microsoft Fabric.
            </motion.p>

            <motion.div
              variants={fadeIn}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Button asChild className={HERO_BTN_PRIMARY}>
                <Link href="/assessment">
                  Get Your Data Readiness Assessment{" "}
                  <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className={HERO_BTN_SECONDARY}>
                <a href="#why-fabric">Explore Microsoft Fabric</a>
              </Button>
            </motion.div>

            <motion.ul
              variants={fadeIn}
              className="mt-10 grid max-w-2xl grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 lg-short:mt-7 lg-short:pt-5"
            >
              {[
                [ShieldCheck, "Enterprise-grade security & governance"],
                [TrendingUp, "Faster insights with AI-powered analytics"],
                [Cloud, "Scalable. Flexible. Future-ready."],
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

          {/* ── Illustration ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="hidden flex-col items-center md:flex lg:col-span-6"
          >
            {/* Sized from the viewport: fills the hero height (minus padding), up to the column width.
                viewBox is 610 × 620 → width ≈ height × 0.984. The extra reserve leaves
                room for the stack logo row at the bottom of the hero. */}
            <div className="relative w-full max-w-[640px] lg:max-w-[min(100%,calc((var(--fit-vh)-80px-200px)*0.984))] lg-short:max-w-[min(100%,calc((var(--fit-vh)-80px-140px)*0.984))]">
              <FabricStack />
            </div>
          </motion.div>
        </div>
        {stack && <HeroStack page={stack} />}
      </div>
    </section>
  );
}

/* ─── Workloads band ───────────────────────────────────────────────────── */

const WORKLOADS = [
  [Factory, "Data Factory"],
  [Layers, "Data Engineering"],
  [Database, "Data Warehouse"],
  [Cpu, "Data Science"],
  [Activity, "Real-Time Intelligence"],
  [PieChart, "Power BI"],
];

/** Fabric workloads, shown as a band directly under the hero (informational, not links). */
export function FabricWorkloads() {
  return (
    <section
      aria-labelledby="fabric-workloads"
      className="border-y border-[#0067B8]/10 bg-gradient-to-r from-[#F4F8FD] via-white to-[#EEF5FC] py-8"
    >
      <div className="container mx-auto max-w-[1320px] px-6 sm:px-8">
        <h2
          id="fabric-workloads"
          className="mb-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#0067B8]"
        >
          Unified Fabric workloads
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {WORKLOADS.map(([Icon, name]) => (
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
