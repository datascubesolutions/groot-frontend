// @ts-nocheck
"use client";

/* Azure AI Foundry — hero, feature band and benefit previews.
   The visual is a grounded RAG answer with citations and evaluation scores
   (taken from the page's service-technician case study). */

import {
  Activity,
  Bot,
  Boxes,
  Cpu,
  Database,
  Eye,
  FileText,
  Gauge,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  FloatChip,
  ProductBand,
  ProductHero,
  VisualCard,
  withVisuals,
} from "./ProductHero";

function RagVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <VisualCard
        icon={Wrench}
        iconClass="bg-violet-50 text-violet-700 ring-violet-100"
        title="Service technician assistant"
        sub="Azure AI Foundry · grounded in 10,000+ documents"
        badge={
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
            Answered in 2.1s
          </span>
        }
      >
        <div className="space-y-3 lg-short:space-y-2.5">
          <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#0067B8] px-4 py-2.5 text-[13px] text-white">
            Error E-214 on the infusion pump after install. What&apos;s the fix?
          </div>
          <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate-700 shadow-sm">
            E-214 means the pressure sensor isn&apos;t calibrated. Run
            calibration from Service Menu 3, then re-seat the sensor cable{" "}
            <sup className="font-semibold text-[#0067B8]">[1]</sup>. If it
            repeats, replace the sensor (part 44-210){" "}
            <sup className="font-semibold text-[#0067B8]">[2]</sup>.
            <div className="mt-2 space-y-1">
              {[
                "[1] Service manual · p. 42",
                "[2] Parts catalog · sensors",
              ].map((s) => (
                <p
                  key={s}
                  className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500"
                >
                  <FileText className="h-3 w-3" /> {s}
                </p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Groundedness", "4.8 / 5"],
              ["Relevance", "4.6 / 5"],
              ["Safety", "Passed"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-slate-50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  {k}
                </p>
                <p className="text-[13px] font-semibold text-slate-900">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </VisualCard>
      <FloatChip className="-right-4 -top-5">
        <Search className="h-4 w-4 text-[#0067B8]" />
        Azure AI Search{" "}
        <span className="text-slate-500">· hybrid retrieval</span>
      </FloatChip>
      <FloatChip className="-bottom-6 -left-6" delay={1.25}>
        <Gauge className="h-4 w-4 text-[#0067B8]" />
        15+ min → seconds <span className="text-slate-500">per answer</span>
      </FloatChip>
    </div>
  );
}

export function AIFoundryHero({ stack } = {}) {
  return (
    <ProductHero
      stack={stack}
      logo="/svg/azureai-color.svg"
      eyebrow="Azure AI Foundry · Production AI"
      srPrefix="Azure AI Foundry development"
      title={["From prototype", "to production."]}
      lead="The platform for building AI applications that actually ship — grounded in your data, observable, and governed from day one."
      cta={{
        label: "Discuss Your AI Project",
        href: "/contact?service=ai-foundry",
      }}
      secondary={{ label: "Explore AI Foundry", href: "#why-ai-foundry" }}
      trust={[
        [Database, "Grounded in your own data (RAG)"],
        [Activity, "Evaluation and tracing built in"],
        [ShieldCheck, "Responsible AI controls"],
      ]}
      visual={<RagVisual />}
      glow="bg-violet-100/50"
    />
  );
}

export function AIFoundryBand() {
  return (
    <ProductBand
      id="ai-foundry-band"
      label="Azure AI Foundry, end to end"
      items={[
        [Boxes, "Model Catalog"],
        [Bot, "Agent Service"],
        [Search, "RAG & AI Search"],
        [Gauge, "Evaluations"],
        [ShieldCheck, "Content Safety"],
        [Database, "Fabric Integration"],
      ]}
    />
  );
}

export const AIFoundryBenefits = withVisuals([
  {
    kind: "rows",
    icon: Boxes,
    title: "Model catalog",
    tag: "One platform",
    rows: [
      {
        label: "GPT-4o",
        sub: "Azure OpenAI · chat & reasoning",
        value: "Deployed",
        state: "ok",
      },
      {
        label: "text-embedding-3-large",
        sub: "Azure OpenAI · embeddings",
        value: "Deployed",
        state: "ok",
      },
      {
        label: "Llama 3.1 70B",
        sub: "Open model · evaluation",
        value: "Testing",
        state: "warn",
      },
      {
        label: "Phi-3 mini",
        sub: "Small model · edge use",
        value: "Available",
        state: "off",
      },
    ],
  },
  {
    kind: "flow",
    icon: Bot,
    title: "Agent workflow",
    tag: "Agent Service",
    steps: [
      { label: "Ticket opened" },
      { label: "Agent reads ticket", state: "ok" },
      { label: "Searches docs", state: "ok" },
      { label: "Drafts fix + parts", state: "ok" },
      { label: "Tech approves", state: "warn" },
    ],
  },
  {
    kind: "chat",
    icon: Database,
    title: "Grounded answers",
    q: "What torque spec for the pump mounting bolts?",
    a: "12 N·m for the four M6 mounting bolts, tightened in a cross pattern.",
    sources: ["Install guide · p. 18", "Spec sheet · rev C"],
  },
  {
    kind: "tiles",
    icon: Eye,
    title: "Observability",
    tag: "Last 7 days",
    tiles: [
      { label: "Requests", value: "18,420", sub: "Traced end to end" },
      { label: "p95 latency", value: "2.4s", sub: "Retrieval + generation" },
      { label: "Groundedness", value: "4.7 / 5", sub: "Automated evaluation" },
      { label: "Cost", value: "Per request", sub: "Tracked by use case" },
    ],
  },
  {
    kind: "rows",
    icon: ShieldCheck,
    title: "Responsible AI",
    tag: "Content safety",
    rows: [
      { label: "Harmful content filters", value: "On", state: "ok" },
      { label: "Prompt-injection shield", value: "On", state: "ok" },
      { label: "Answers without citations", value: "Blocked", state: "bad" },
      { label: "Human review queue", value: "Low-confidence", state: "warn" },
    ],
  },
  {
    kind: "rows",
    icon: Cpu,
    title: "Enterprise deployment",
    tag: "Your tenant",
    rows: [
      {
        label: "Private networking",
        sub: "No public endpoints",
        value: "Enabled",
        state: "ok",
      },
      {
        label: "Managed identity",
        sub: "No keys in code",
        value: "Enabled",
        state: "ok",
      },
      {
        label: "Data residency",
        sub: "Region-pinned",
        value: "Configured",
        state: "ok",
      },
      {
        label: "Autoscale",
        sub: "Provisioned throughput",
        value: "Configured",
        state: "ok",
      },
    ],
  },
]);
