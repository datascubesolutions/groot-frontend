// @ts-nocheck
// src/components/sections/microsoft/BenefitsSection.jsx
"use client";
import { AnimatePresence, m as motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { CARD, CONTAINER, EYEBROW, H2, LEAD, SECTION, BG_BLUE } from "./styles";
import { RichLead } from "@/components/shared/RichLead";
import { RichTitle } from "./RichTitle";

export function BenefitsSection({
  id,
  title = "Why Leading Teams Choose Fabric",
  subtitle = "Eliminate data silos, lower licensing costs, and empower executive teams with one source of truth.",
  benefits = [],
  workspaceLabel = "Fabric workspace",
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!benefits || benefits.length === 0) return null;

  // Real CSS-based UI visualizer (Light Theme)
  const renderDashboardUI = (index) => {
    switch (index) {
      case 0: // One Lake, One Truth (Unified Data)
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full gap-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-slate-800 font-semibold text-sm flex items-center gap-2">
                <Database className="w-4 h-4 text-[#0067B8]" /> OneLake Storage
              </h4>
              <span className="text-[#0067B8] text-xs font-mono bg-blue-50 px-2 py-1 rounded-md border border-blue-100">
                Sync: Active
              </span>
            </div>
            <div className="flex gap-2 h-24 sm:gap-4">
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center transition-shadow hover:shadow-md">
                <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase mb-1">
                  AWS S3
                </span>
                <span className="whitespace-nowrap text-slate-800 font-mono text-[15px] font-bold sm:text-lg">
                  24.5 TB
                </span>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center transition-shadow hover:shadow-md">
                <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase mb-1">
                  Azure Blob
                </span>
                <span className="whitespace-nowrap text-slate-800 font-mono text-[15px] font-bold sm:text-lg">
                  18.2 TB
                </span>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center transition-shadow hover:shadow-md">
                <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase mb-1">
                  GCS
                </span>
                <span className="whitespace-nowrap text-slate-800 font-mono text-[15px] font-bold sm:text-lg">
                  9.4 TB
                </span>
              </div>
            </div>
            <div className="flex-1 bg-gradient-to-tr from-emerald-50 to-white rounded-xl border border-emerald-100 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b9811a_1px,transparent_1px),linear-gradient(to_bottom,#10b9811a_1px,transparent_1px)] bg-[size:14px_14px]" />
              <span className="text-emerald-700 text-[11px] font-bold tracking-[0.2em] uppercase mb-2 relative z-10 bg-white/60 px-2 py-0.5 rounded backdrop-blur-sm">
                Unified Fabric Workspace
              </span>
              <span className="text-emerald-950 font-mono text-4xl font-extrabold relative z-10">
                52.1 TB
              </span>
            </div>
          </motion.div>
        );
      case 1: // Governance (Security Table)
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full gap-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-slate-800 font-semibold text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0067B8]" /> Access
                Governance
              </h4>
              <span className="text-slate-500 text-xs font-mono">
                Real-time Audit Log
              </span>
            </div>
            <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="grid grid-cols-4 gap-4 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                <div>User</div>
                <div>Resource</div>
                <div>Policy</div>
                <div>Status</div>
              </div>
              <div className="flex-1 p-2 space-y-1.5">
                {[
                  {
                    user: "j.smith@corp",
                    res: "Finance_Q3",
                    pol: "Confidential",
                    stat: "Granted",
                    color: "text-emerald-700 bg-emerald-50",
                  },
                  {
                    user: "service_acct",
                    res: "HR_Records",
                    pol: "Highly Restricted",
                    stat: "Blocked",
                    color: "text-red-700 bg-red-50",
                  },
                  {
                    user: "a.davis@corp",
                    res: "Marketing_Lake",
                    pol: "Internal",
                    stat: "Granted",
                    color: "text-emerald-700 bg-emerald-50",
                  },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-4 gap-4 px-2 py-2 rounded-lg border border-transparent hover:border-slate-100 hover:bg-slate-50 text-xs items-center transition-colors"
                  >
                    <div className="text-slate-700 font-medium truncate">
                      {row.user}
                    </div>
                    <div className="text-slate-700 font-mono text-[11px] truncate">
                      {row.res}
                    </div>
                    <div>
                      <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-1 rounded text-[10px] font-medium">
                        {row.pol}
                      </span>
                    </div>
                    <div>
                      <span
                        className={`px-2 py-1 rounded text-[10px] font-bold ${row.color}`}
                      >
                        {row.stat}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 2: // One Bill (Cost Trends)
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full gap-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-slate-800 font-semibold text-sm flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#0067B8]" /> Compute
                Consumption
              </h4>
              <span className="text-emerald-700 text-xs font-bold font-mono bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">
                -32% YoY
              </span>
            </div>
            <div className="flex gap-4 h-20">
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col justify-center">
                <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase mb-1">
                  Total Capacity Units
                </span>
                <span className="text-slate-800 font-mono text-2xl font-bold">
                  1,024 CU
                </span>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col justify-center">
                <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase mb-1">
                  Estimated Cost
                </span>
                <span className="text-emerald-600 font-mono text-2xl font-bold">
                  $4,250
                </span>
              </div>
            </div>
            <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col justify-end relative overflow-hidden">
              <div className="absolute inset-0 opacity-40">
                {/* CSS Line Chart Representation */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="w-full h-full stroke-[#0067B8] fill-blue-50"
                >
                  <path
                    d="M0,100 L0,50 L20,60 L40,40 L60,55 L80,20 L100,30 L100,100 Z"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div className="relative z-10 flex justify-between w-full text-slate-500 text-[10px] font-mono font-semibold">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </div>
          </motion.div>
        );
      case 3: // Query Without Copying (Terminal)
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full gap-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-slate-800 font-semibold text-sm flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#0067B8]" /> SQL Analytics
                Endpoint
              </h4>
              <span className="text-[#0067B8] text-xs font-mono bg-blue-50 border border-blue-100 px-2 py-1 rounded-md">
                Execution: 0.04s
              </span>
            </div>
            {/* Keeping terminal dark for contrast and realism */}
            <div className="flex-1 bg-[#1d2d34] rounded-xl border border-slate-800 shadow-lg p-4 flex flex-col overflow-hidden font-mono text-[13px] relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-[#0067B8]" />
              <div className="text-slate-300 mb-4 leading-relaxed mt-2">
                <span className="text-pink-400 font-bold">SELECT</span>{" "}
                c.CustomerName, <br />
                <span className="text-pink-400 font-bold">SUM</span>
                (s.TotalAmount){" "}
                <span className="text-pink-400 font-bold">AS</span> Revenue
                <br />
                <span className="text-pink-400 font-bold">FROM</span>{" "}
                UnifiedLake.Sales s<br />
                <span className="text-pink-400 font-bold">JOIN</span>{" "}
                DeltaShare.Customers c{" "}
                <span className="text-pink-400 font-bold">ON</span> s.CustID =
                c.ID
                <br />
                <span className="text-pink-400 font-bold">GROUP BY</span>{" "}
                c.CustomerName;
              </div>
              <div className="mt-auto border-t border-slate-800 pt-3">
                <div className="text-emerald-400 text-xs mb-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Query succeeded. 0 rows
                  copied.
                </div>
                <div className="flex gap-4 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  <span>Engine: Polaris</span>
                  <span>Data Moved: 0 Bytes</span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 4: // AI-Ready (Copilot Chat)
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full gap-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-slate-800 font-semibold text-sm flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#0067B8]" /> Copilot for Fabric
              </h4>
              <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-md">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                <span className="text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                  Online
                </span>
              </span>
            </div>
            <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-4 overflow-hidden relative">
              <div className="absolute inset-0 bg-slate-50/50 pointer-events-none" />

              <div className="self-end bg-[#0067B8] text-white text-sm px-4 py-2.5 rounded-t-2xl rounded-bl-2xl max-w-[85%] shadow-md relative z-10 font-medium">
                Summarize Q3 revenue anomalies.
              </div>

              <div className="self-start bg-white border border-slate-200 shadow-lg text-slate-700 text-[13px] px-5 py-4 rounded-t-2xl rounded-br-2xl max-w-[95%] relative z-10 leading-relaxed">
                <div className="flex gap-2 items-center mb-3 pb-2 border-b border-slate-100">
                  <Sparkles className="w-4 h-4 text-[#0067B8]" />{" "}
                  <span className="text-[11px] text-[#0067B8] font-bold uppercase tracking-widest">
                    Generated Insight
                  </span>
                </div>
                Revenue dropped{" "}
                <span className="font-bold text-red-600">14%</span> in EU region
                during August due to supply chain delays. I&apos;ve
                automatically created a PowerBI report with the filtered data.
                <span
                  aria-hidden="true"
                  className="mt-4 w-full bg-blue-50 border border-blue-100 text-[#0067B8] font-semibold py-2 rounded-lg text-xs flex items-center justify-center gap-2"
                >
                  <BarChart3 className="w-3.5 h-3.5" /> Open Generated Report
                </span>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <section id={id} className={`${SECTION} scroll-mt-20 ${BG_BLUE}`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: header + benefit tabs */}
          <div className="flex flex-col lg:col-span-5">
            <div className="mb-8 lg-short:mb-5">
              <p className={EYEBROW}>Core benefits</p>
              <h2 className={H2}>
                <RichTitle>{title}</RichTitle>
              </h2>
              {subtitle && (
                <p className={LEAD}>
                  <RichLead>{subtitle}</RichLead>
                </p>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Benefits"
              aria-orientation="vertical"
              className="flex flex-col border-l border-slate-200"
            >
              {benefits.map((benefit, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`group -ml-px flex w-full items-center gap-3.5 rounded-r-xl border-l-2 py-3 pl-5 pr-3 text-left transition-all duration-200 lg-short:py-2 ${
                      isActive
                        ? "border-[#0067B8] bg-white shadow-[0_8px_24px_-14px_rgba(0,103,184,0.45)]"
                        : "border-transparent hover:border-slate-300 hover:bg-white/70"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors [&_svg]:h-[18px] [&_svg]:w-[18px] ${
                        isActive
                          ? "bg-gradient-to-br from-[#1A7FD0] to-[#0057A0] text-white shadow-[0_6px_14px_-6px_rgba(0,103,184,0.6)]"
                          : "bg-white text-slate-500 ring-1 ring-slate-200 group-hover:text-[#0067B8]"
                      }`}
                    >
                      {benefit.icon || <CheckCircle2 />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[15px] font-semibold leading-tight ${isActive ? "text-slate-900" : "text-slate-700"}`}
                      >
                        {benefit.title}
                      </span>
                      {benefit.outcome && (
                        <span className="mt-0.5 block truncate text-[13px] text-slate-700">
                          {benefit.outcome}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: active benefit + mockup */}
          <div
            className={`${CARD} flex flex-col p-6 lg:col-span-7 lg:p-8 lg-short:p-5`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${activeIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mb-5 shrink-0 lg-short:mb-4"
              >
                <p className="mb-2 text-[13px] font-semibold tabular-nums text-slate-500">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(benefits.length).padStart(2, "0")}
                </p>
                <p className="mb-2 text-2xl font-semibold tracking-tight text-slate-900 lg-short:text-xl">
                  {benefits[activeIndex].title}
                </p>
                <p className="text-[15px] leading-relaxed text-slate-700 lg-short:text-[14px]">
                  {benefits[activeIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex min-h-[250px] w-full flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <Lock className="h-3 w-3" /> {workspaceLabel}
                </span>
              </div>
              <div className="flex-1 overflow-hidden bg-slate-50/60 p-4 lg:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`ui-${activeIndex}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full"
                  >
                    {benefits[activeIndex].visual ??
                      renderDashboardUI(activeIndex)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
