"use client";

/*
 * Hero visual for Data Integration: an example Data Factory pipeline monitor,
 * built in code (replaces a glossy stock 3D render shown greyed-out on black).
 * Everything comes from the page: ERP / CRM / field service / REST API sources,
 * parameterized incremental loads (instead of nightly truncate-and-reload),
 * Teams alerting within minutes, and the four delivery phases.
 */

import { m as motion } from "framer-motion";
import { Bell, Check, RotateCw } from "lucide-react";

const RUNS = [
  {
    source: "ERP · GL & invoices",
    mode: "Incremental",
    sched: "Hourly",
    state: "ok",
    took: "2m 41s",
  },
  {
    source: "CRM · accounts & deals",
    mode: "Incremental",
    sched: "Hourly",
    state: "ok",
    took: "1m 08s",
  },
  {
    source: "Field service · jobs",
    mode: "Incremental",
    sched: "Every 15 min",
    state: "ok",
    took: "0m 52s",
  },
  {
    source: "REST API · inventory",
    mode: "Incremental",
    sched: "Every 15 min",
    state: "retry",
    took: "Retry 1 of 3",
  },
];

export function PipelineMonitor() {
  return (
    <div className="relative flex h-full flex-col bg-white p-5 sm:p-6 lg:p-5 lg-short:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.04)_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div className="relative mb-2 flex items-baseline justify-between border-b-2 border-foreground pb-1.5">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground">
          Example pipeline monitor
        </p>
        <p className="font-mono text-[11px] font-semibold text-muted-foreground">
          → Fabric Lakehouse
        </p>
      </div>

      <div className="relative mb-1.5 grid grid-cols-[1fr_auto] gap-2 text-[10px] lg-short:hidden font-bold uppercase tracking-widest text-muted-foreground">
        <span>Source · load</span>
        <span>Last run</span>
      </div>

      <ol className="relative flex flex-1 flex-col justify-between gap-1">
        {RUNS.map((r, i) => {
          const ok = r.state === "ok";
          return (
            <motion.li
              key={r.source}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3 + i * 0.08,
                duration: 0.35,
                ease: "easeOut",
              }}
              className={`grid grid-cols-[1fr_auto] items-center gap-3 border-2 px-3 py-1.5 lg-short:py-1 ${
                ok
                  ? "border-foreground/20 bg-background"
                  : "border-amber-500 bg-amber-50"
              }`}
            >
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-bold text-foreground">
                  {r.source}
                </span>
                <span className="block font-mono text-[10px] font-semibold text-muted-foreground">
                  {r.mode} · {r.sched}
                </span>
              </span>
              <span
                className={`flex items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-semibold ${
                  ok ? "text-emerald-800" : "text-amber-800"
                }`}
              >
                {ok ? (
                  <span className="flex h-4 w-4 items-center justify-center bg-emerald-600 text-white">
                    <Check
                      className="h-3 w-3"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                ) : (
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {r.took}
                <span className="sr-only">{ok ? "succeeded" : "retrying"}</span>
              </span>
            </motion.li>
          );
        })}
      </ol>

      <p className="relative mt-2.5 flex items-center gap-2 border-t border-foreground/15 pt-2.5 text-[12px] font-semibold text-foreground lg-short:mt-2 lg-short:pt-2">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center border-2 border-foreground bg-background">
          <Bell className="h-3 w-3" aria-hidden="true" />
        </span>
        Alert posted to Teams #data-ops — 2 min after the failed attempt
      </p>
    </div>
  );
}

const PHASES = [
  { week: "Wk 1–2", title: "Discovery", state: "done" },
  { week: "Wk 2–6", title: "Pipeline development", state: "done" },
  { week: "Wk 6–7", title: "Testing & optimization", state: "active" },
  { week: "Wk 7–8", title: "Deployment & handoff", state: "next" },
];

export function IntegrationPhases() {
  return (
    <div className="bg-card px-5 py-4 sm:px-6 lg:px-5 lg:py-3.5 lg-short:px-4 lg-short:py-2.5">
      <p className="mb-3 text-[11px] font-black uppercase tracking-[0.2em] text-foreground lg-short:mb-2">
        Where the example project stands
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
