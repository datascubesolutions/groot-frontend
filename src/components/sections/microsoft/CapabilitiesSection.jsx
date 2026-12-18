// @ts-nocheck
// src/components/sections/microsoft/CapabilitiesSection.jsx
"use client";
import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  Box,
  CheckCircle2,
  Database,
  GitMerge,
  Layers,
  Lock,
  Shield,
} from "lucide-react";
import { RichLead } from "@/components/shared/RichLead";
import { RichTitle } from "./RichTitle";
import {
  BG_DOTS,
  CARD,
  CARD_HOVER,
  CONTAINER,
  EYEBROW,
  H2,
  LEAD,
  SECTION,
} from "./styles";

/**
 * "What We Deliver" — capability cards. The four Fabric capabilities get a
 * small illustrative graphic each (four across on wide desktops); other
 * pages' six capabilities render as a 3 × 2 grid..
 */

const ICONS = [Box, Database, GitMerge, Shield, Layers, Lock];

function WorkspaceGraphic() {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="rounded-md border border-slate-200 bg-white py-1.5 text-center text-xs font-semibold text-slate-700">
        Fabric tenant
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          ["Prod", "F64"],
          ["Dev", "F32"],
        ].map(([env, sku]) => (
          <div
            key={env}
            className="rounded-md border border-dashed border-slate-300 bg-white px-2.5 py-2"
          >
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <span>{env}</span>
              <span className="text-[#0067B8]">{sku}</span>
            </div>
            <div className="mb-1 h-1.5 w-4/5 rounded-full bg-[#0067B8]/40" />
            <div className="h-1.5 w-1/2 rounded-full bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MedallionGraphic() {
  return (
    <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
      {[
        ["Bronze", "Raw", "bg-[#B87333]"],
        ["Silver", "Cleaned", "bg-slate-400"],
        ["Gold", "Business-ready", "bg-amber-500"],
      ].map(([name, tag, dot]) => (
        <div
          key={name}
          className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-1.5"
        >
          <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-800">
            <span className={`h-2 w-2 rounded-full ${dot}`} />
            {name}
          </span>
          <span className="text-xs text-slate-500">{tag}</span>
        </div>
      ))}
    </div>
  );
}

function PipelineGraphic({ reduceMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5"
    >
      <div className="flex flex-col items-center gap-1">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white">
          <Database className="h-4 w-4 text-slate-500" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Source
        </span>
      </div>
      <div className="flex flex-1 items-center px-3">
        <div className="relative flex h-0.5 w-full items-center justify-center bg-slate-300">
          {(inView || reduceMotion) && (
            <motion.span
              animate={reduceMotion ? undefined : { x: [-36, 36] }}
              transition={{
                repeat: Infinity,
                duration: 1.6,
                ease: "easeInOut",
                repeatType: "reverse",
              }}
              className="h-2.5 w-2.5 rounded-full bg-[#0067B8]"
            />
          )}
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0067B8]/40 bg-[#0067B8]/10">
          <Layers className="h-4 w-4 text-[#0067B8]" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0067B8]">
          Lakehouse
        </span>
      </div>
    </div>
  );
}

function PurviewGraphic() {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="mb-1 flex items-center justify-between border-b border-slate-200 pb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <span>Asset</span>
        <span>Sensitivity</span>
      </div>
      {[
        [
          "Customer_PII",
          "Highly confidential",
          "bg-rose-50 text-rose-700 ring-rose-200",
        ],
        [
          "Q3_Financials",
          "Confidential",
          "bg-amber-50 text-amber-700 ring-amber-200",
        ],
      ].map(([name, label, tone]) => (
        <div
          key={name}
          className="flex items-center justify-between gap-2 py-1.5"
        >
          <span className="flex min-w-0 items-center gap-1.5 truncate text-[12px] font-semibold text-slate-800">
            <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            {name}
          </span>
          <span
            className={`shrink-0 rounded px-1.5 py-0.5 text-xs font-semibold ring-1 ${tone}`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function CapabilitiesSection({
  title = "What We Deliver",
  // No default: the old one named Fabric and showed on every Microsoft page.
  subtitle,
  capabilities = [],
}) {
  const reduceMotion = useReducedMotion();
  if (!capabilities || capabilities.length === 0) return null;

  // The four graphics illustrate the Fabric capabilities; shown only for that set.
  const showGraphics = capabilities.length === 4;
  const graphics = [
    <WorkspaceGraphic key="w" />,
    <MedallionGraphic key="m" />,
    <PipelineGraphic key="p" reduceMotion={reduceMotion} />,
    <PurviewGraphic key="v" />,
  ];

  return (
    <section className={`${SECTION} ${BG_DOTS}`}>
      <div className={CONTAINER}>
        <div className="mx-auto mb-12 max-w-3xl text-center lg-short:mb-8">
          <p className={EYEBROW}>What we deliver</p>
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
          className={`grid grid-cols-1 md:grid-cols-2 ${showGraphics ? "gap-5 xl:grid-cols-4" : "gap-4 lg:grid-cols-3 lg-short:gap-3"}`}
        >
          {capabilities.map((cap, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={cap.title}
                className={`${CARD} ${CARD_HOVER} group relative flex flex-col overflow-hidden p-5 ${showGraphics ? "lg:p-6 lg-short:p-5" : "lg:p-5 lg-short:px-4 lg-short:py-3.5"}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0067B8] to-sky-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="mb-2.5 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1A7FD0] to-[#0057A0] text-white shadow-[0_6px_14px_-6px_rgba(0,103,184,0.6)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-slate-900">
                    {cap.title}
                  </h3>
                </div>
                <p
                  className={`text-[15px] leading-relaxed text-slate-700 lg-short:text-[13px] ${showGraphics ? "" : "mb-3 lg-short:mb-2.5 lg-short:leading-snug"}`}
                >
                  {cap.description}
                </p>
                {cap.outcome && (
                  <p
                    className={`flex items-start gap-1.5 text-[13px] font-medium text-slate-800 ${showGraphics ? "mt-3" : "mt-auto border-t border-slate-100 pt-3 lg-short:pt-2.5"}`}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      strokeWidth={1.75}
                    />
                    {cap.outcome}
                  </p>
                )}
                {showGraphics && (
                  <div className="mt-auto pt-5 lg-short:pt-3">
                    {graphics[i]}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
