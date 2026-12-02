// @ts-nocheck
"use client";

/*
 * Hero visual for Data Modernization: an example migration plan built in code
 * (replaces an AI-generated diagram whose baked-in labels were unreadable).
 * Systems, waves and phases come from the page's own copy: SQL Server 2014,
 * Azure Synapse, Azure Analysis Services, SSIS, 200+ Power BI reports, and
 * the "migrate → validate → parallel run → cutover" wave loop.
 */

import { m as motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const STATUS = {
  migrated: {
    label: "Migrated",
    cls: "border-emerald-600 bg-emerald-50 text-emerald-800",
  },
  parallel: {
    label: "Parallel run",
    cls: "border-amber-500 bg-amber-50 text-amber-800",
  },
  validating: {
    label: "Validating",
    cls: "border-amber-500 bg-amber-50 text-amber-800",
  },
  scheduled: {
    label: "Scheduled",
    cls: "border-foreground/20 bg-background text-muted-foreground",
  },
};

const ROWS = [
  { from: "SQL Server 2014", to: "Fabric Lakehouse", status: "migrated" },
  { from: "SSIS packages", to: "Data Factory", status: "migrated" },
  {
    from: "Azure Analysis Services",
    to: "Semantic models",
    status: "parallel",
  },
  { from: "Azure Synapse", to: "Fabric Warehouse", status: "validating" },
  {
    from: "200+ Power BI reports",
    to: "Repointed, unchanged",
    status: "scheduled",
  },
];

function StatusMark({ status }) {
  if (status === "migrated")
    return (
      <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-emerald-600 text-white">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    );
  if (status === "scheduled")
    return (
      <span className="h-4 w-4 shrink-0 border-2 border-foreground/25 bg-background" />
    );
  return (
    <span className="flex h-4 w-4 shrink-0 items-center justify-center border-2 border-amber-500 bg-amber-50">
      <span className="h-1.5 w-1.5 bg-amber-500" />
    </span>
  );
}

export function MigrationMap() {
  return (
    <div className="relative flex h-full flex-col bg-white p-5 sm:p-6 lg:p-5 xl:p-6 lg-short:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.04)_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div className="relative mb-4 flex items-baseline justify-between border-b-2 border-foreground pb-2 lg-short:mb-2.5">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground">
          Example migration plan
        </p>
        <p className="font-mono text-[11px] font-semibold text-muted-foreground">
          Wave 2 of 3
        </p>
      </div>

      <div className="relative mb-2 grid grid-cols-[1fr_16px_1fr] gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground lg-short:mb-1.5">
        <span>Legacy</span>
        <span />
        <span>Microsoft Fabric</span>
      </div>

      <ol className="relative flex flex-1 flex-col justify-between gap-2 lg-short:gap-1.5">
        {ROWS.map((r, i) => {
          const st = STATUS[r.status];
          const done = r.status === "migrated";
          return (
            <motion.li
              key={r.from}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3 + i * 0.08,
                duration: 0.4,
                ease: "easeOut",
              }}
              className="grid grid-cols-[1fr_16px_1fr] items-center gap-2"
            >
              <span
                className={`truncate border-2 px-2.5 py-1.5 text-[12px] font-semibold lg-short:py-1 ${
                  done
                    ? "border-foreground/15 bg-background text-muted-foreground line-through decoration-foreground/30"
                    : "border-foreground/25 bg-background text-foreground"
                }`}
              >
                {r.from}
              </span>
              <ArrowRight
                className={`h-4 w-4 ${done ? "text-emerald-700" : "text-muted-foreground"}`}
                aria-hidden="true"
              />
              <span
                className={`flex min-w-0 items-center gap-2 border-2 px-2.5 py-1.5 lg-short:py-1 ${st.cls}`}
              >
                <StatusMark status={r.status} />
                <span className="truncate text-[12px] font-bold text-foreground">
                  {r.to}
                </span>
                <span className="sr-only">— {st.label}</span>
              </span>
            </motion.li>
          );
        })}
      </ol>

      <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-foreground/15 pt-3 text-[11px] font-semibold text-muted-foreground lg-short:mt-2.5 lg-short:pt-2">
        {["migrated", "parallel", "scheduled"].map((k) => (
          <span
            key={k}
            className="flex items-center gap-1.5"
            aria-hidden="true"
          >
            <StatusMark status={k} />{" "}
            {k === "parallel" ? "Validating / parallel run" : STATUS[k].label}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1.5 font-bold text-emerald-800">
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />{" "}
          Reports intact
        </span>
      </div>
    </div>
  );
}

const PHASES = [
  { week: "Wk 1–3", title: "Assessment & planning", state: "done" },
  { week: "Wk 4–6", title: "Fabric platform build", state: "done" },
  { week: "Wk 7–16", title: "Iterative migration", state: "active" },
  { week: "Wk 16–20", title: "Cutover & decommission", state: "next" },
];

export function MigrationPhases() {
  return (
    <div className="bg-card p-5 sm:p-6 lg:p-5 xl:p-6 lg-short:px-4 lg-short:py-3">
      <p className="mb-3 text-[11px] font-black uppercase tracking-[0.2em] text-foreground lg-short:mb-2">
        Where the example plan stands
      </p>
      <ol className="space-y-2 lg-short:space-y-1.5">
        {PHASES.map((p) => (
          <li
            key={p.title}
            className="grid grid-cols-[18px_64px_1fr_auto] items-center gap-2"
          >
            <span
              aria-hidden="true"
              className={`flex h-[18px] w-[18px] items-center justify-center border-2 ${
                p.state === "done"
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : p.state === "active"
                    ? "border-amber-500 bg-amber-50"
                    : "border-foreground/25 bg-background"
              }`}
            >
              {p.state === "done" && (
                <Check className="h-3 w-3" strokeWidth={3} />
              )}
              {p.state === "active" && (
                <span className="h-1.5 w-1.5 bg-amber-500" />
              )}
            </span>
            <span className="font-mono text-[11px] font-semibold text-muted-foreground">
              {p.week}
            </span>
            <span
              className={`text-[13px] font-bold ${p.state === "next" ? "text-muted-foreground" : "text-foreground"}`}
            >
              {p.title}
            </span>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                p.state === "done"
                  ? "text-emerald-700"
                  : p.state === "active"
                    ? "text-amber-800"
                    : "text-muted-foreground"
              }`}
            >
              {p.state === "done"
                ? "Done"
                : p.state === "active"
                  ? "In progress"
                  : "Next"}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
