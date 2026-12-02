"use client";

/*
 * Hero visual for Foundation Build: an example Fabric foundation blueprint,
 * built in code (replaces an AI-generated pyramid whose baked-in text was
 * garbled and even printed its own prompt). Everything shown comes from the
 * page's deliverables: Dev/Test/Prod workspaces, Bronze/Silver/Gold layers,
 * Purview + sensitivity labels, OneLake security, CI/CD with no direct
 * developer writes to Prod, and the four 2-week phases.
 */

import { m as motion } from "framer-motion";
import { Check, Lock } from "lucide-react";

const ENVS = ["Dev", "Test", "Prod"];
const LAYERS = [
  { name: "Bronze", note: "Raw", item: "Lakehouse" },
  { name: "Silver", note: "Cleansed", item: "Lakehouse" },
  { name: "Gold", note: "Business", item: "Warehouse" },
];
const CONTROLS = [
  "Purview scanning & lineage",
  "Sensitivity labels carry to Power BI",
  "OneLake security on Gold",
  "CI/CD — no direct writes to Prod",
];

export function FoundationBlueprint() {
  return (
    <div className="relative flex h-full flex-col bg-white p-5 sm:p-6 lg:p-5 lg-short:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.04)_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div className="relative mb-3 flex items-baseline justify-between border-b-2 border-foreground pb-2 lg-short:mb-2">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground">
          Example foundation blueprint
        </p>
        <p className="font-mono text-[11px] font-semibold text-muted-foreground">
          Fabric tenant
        </p>
      </div>

      {/* Workspaces × medallion layers */}
      <div className="relative grid grid-cols-[64px_repeat(3,1fr)] gap-1.5">
        <span />
        {ENVS.map((e) => (
          <span
            key={e}
            className={`flex items-center justify-center gap-1 border-2 py-1 text-[11px] font-black uppercase tracking-wider ${
              e === "Prod"
                ? "border-foreground bg-foreground text-background"
                : "border-foreground/25 bg-background text-foreground"
            }`}
          >
            {e === "Prod" && <Lock className="h-3 w-3" aria-hidden="true" />}
            {e}
          </span>
        ))}

        {LAYERS.map((l, li) => (
          <div key={l.name} className="contents">
            <span className="flex flex-col justify-center">
              <span className="text-[12px] font-black uppercase text-foreground">
                {l.name}
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground">
                {l.note}
              </span>
            </span>
            {ENVS.map((e, ei) => (
              <motion.span
                key={e}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.3 + li * 0.12 + ei * 0.05,
                  duration: 0.3,
                  ease: "easeOut",
                }}
                className={`flex items-center justify-center border-2 px-1 py-2 text-[11px] font-bold lg-short:py-1.5 ${
                  l.name === "Gold"
                    ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                    : "border-foreground/20 bg-background text-foreground"
                }`}
              >
                {l.item}
              </motion.span>
            ))}
          </div>
        ))}
      </div>

      <p className="relative mt-2 text-[11px] font-semibold text-muted-foreground lg-short:hidden">
        Changes move Dev → Test → Prod through deployment pipelines only.
      </p>

      {/* Controls */}
      <ul className="relative mt-3 grid flex-1 grid-cols-1 content-end gap-1.5 border-t border-foreground/15 pt-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 lg-short:mt-3 lg-short:pt-2">
        {CONTROLS.map((c) => (
          <li
            key={c}
            className="flex items-center gap-2 text-[12px] font-semibold text-foreground"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-emerald-600 text-white">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

const PHASES = [
  { week: "Wk 1–2", title: "Requirements & design", state: "done" },
  { week: "Wk 3–4", title: "Core infrastructure", state: "done" },
  { week: "Wk 5–6", title: "Security & governance", state: "active" },
  { week: "Wk 7–8", title: "DevOps & handoff", state: "next" },
];

export function FoundationPhases() {
  return (
    <div className="bg-card px-5 py-4 sm:px-6 lg:px-5 xl:px-6 lg-short:px-4 lg-short:py-3">
      <p className="mb-3 text-[11px] font-black uppercase tracking-[0.2em] text-foreground lg-short:mb-2">
        Where the example build stands
      </p>
      <ol className="grid grid-cols-2 gap-x-3 gap-y-3 xl:grid-cols-4">
        {PHASES.map((p) => (
          <li key={p.title} className="min-w-0">
            <div
              aria-hidden="true"
              className={`mb-1.5 h-1.5 ${
                p.state === "done"
                  ? "bg-emerald-600"
                  : p.state === "active"
                    ? "bg-amber-500"
                    : "bg-foreground/15"
              }`}
            />
            <p className="font-mono text-[11px] font-semibold text-muted-foreground">
              {p.week}
              <span className="sr-only">
                {" "}
                —{" "}
                {p.state === "done"
                  ? "done"
                  : p.state === "active"
                    ? "in progress"
                    : "next"}
              </span>
            </p>
            <p
              className={`text-[12px] font-bold leading-snug ${p.state === "next" ? "text-muted-foreground" : "text-foreground"}`}
            >
              {p.title}
            </p>
          </li>
        ))}
      </ol>
      <div
        className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 bg-emerald-600" /> Done
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 bg-amber-500" /> In progress
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 bg-foreground/15" /> Next
        </span>
      </div>
    </div>
  );
}
