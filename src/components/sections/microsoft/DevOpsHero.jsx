// @ts-nocheck
"use client";

/* Azure DevOps (DataOps) — hero, feature band and benefit previews.
   The visual is a pull request moving through a CI/CD pipeline (taken from
   the page's retail case study: PR policies, dbt tests, minutes-long deploys). */

import {
  Boxes,
  CheckCircle2,
  Clock,
  FlaskConical,
  GitBranch,
  GitPullRequest,
  Layers,
  Rocket,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import {
  FloatChip,
  ProductBand,
  ProductHero,
  VisualCard,
  withVisuals,
} from "./ProductHero";

const STAGES = [
  { name: "Build", detail: "ADF · Databricks · SQL", time: "1m 12s" },
  { name: "dbt tests", detail: "48 passed", time: "1m 40s" },
  { name: "Deploy to Test", detail: "Automated", time: "0m 51s" },
  { name: "Deploy to Prod", detail: "Approved by data lead", time: "0m 55s" },
];

function PipelineVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <VisualCard
        icon={GitPullRequest}
        title="PR #142 · Add order-level revenue model"
        sub="feature/order-revenue → main"
        badge={
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
            1 of 1 approvals
          </span>
        }
      >
        <ol className="space-y-2">
          {STAGES.map((s, i) => (
            <li
              key={s.name}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 lg-short:py-2"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-slate-900">
                  <span className="mr-1.5 font-mono text-[11px] text-slate-500">
                    0{i + 1}
                  </span>
                  {s.name}
                </p>
                <p className="text-[11px] text-slate-500">{s.detail}</p>
              </div>
              <span className="font-mono text-[11px] font-semibold text-slate-500">
                {s.time}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2.5 lg-short:mt-3">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-700">
            <Rocket className="h-3.5 w-3.5 text-[#0067B8]" /> Deployed Tuesday
            2:14 PM
          </span>
          <span className="font-mono text-[11px] font-semibold text-emerald-700">
            Total 4m 38s
          </span>
        </div>
      </VisualCard>
      <FloatChip className="-right-4 -top-5">
        <ShieldCheck className="h-4 w-4 text-[#0067B8]" />
        Branch policy:{" "}
        <span className="text-slate-500">no direct pushes to main</span>
      </FloatChip>
      <FloatChip className="-bottom-6 -left-6" delay={1.25}>
        <Clock className="h-4 w-4 text-[#0067B8]" />
        No more deployment weekends
      </FloatChip>
    </div>
  );
}

export function DevOpsHero({ stack } = {}) {
  return (
    <ProductHero
      stack={stack}
      logo="/svg/azure-devops.svg"
      eyebrow="Azure DevOps · DataOps"
      srPrefix="DataOps and Azure DevOps implementation"
      title={["Ship data changes", "with confidence."]}
      lead="Version control, CI/CD, and testing — because “I'll just update production” isn't a deployment strategy."
      cta={{
        label: "Assess Your DataOps Maturity",
        href: "/contact?service=devops-assessment",
      }}
      secondary={{ label: "Explore DataOps", href: "#why-devops" }}
      trust={[
        [GitBranch, "Every change version-controlled"],
        [FlaskConical, "Automated tests before production"],
        [Rocket, "Deploys in minutes, during business hours"],
      ]}
      visual={<PipelineVisual />}
    />
  );
}

export function DevOpsBand() {
  return (
    <ProductBand
      id="devops-band"
      label="DataOps, end to end"
      items={[
        [GitBranch, "Git Repositories"],
        [Workflow, "YAML Pipelines"],
        [GitPullRequest, "Pull Requests"],
        [FlaskConical, "Automated Tests"],
        [Layers, "Dev / Test / Prod"],
        [Boxes, "Terraform"],
      ]}
    />
  );
}

export const DevOpsBenefits = withVisuals([
  {
    kind: "rows",
    icon: GitBranch,
    title: "Repository",
    tag: "main",
    rows: [
      {
        label: "/adf",
        sub: "Data Factory pipelines",
        value: "Versioned",
        state: "ok",
      },
      {
        label: "/databricks",
        sub: "Notebooks",
        value: "Versioned",
        state: "ok",
      },
      {
        label: "/sql",
        sub: "Warehouse schema",
        value: "Versioned",
        state: "ok",
      },
      {
        label: "/powerbi",
        sub: "Semantic models & reports",
        value: "Versioned",
        state: "ok",
      },
    ],
  },
  {
    kind: "flow",
    icon: Workflow,
    title: "CI/CD pipeline",
    tag: "YAML",
    steps: [
      { label: "Commit" },
      { label: "Build", state: "ok" },
      { label: "Test", state: "ok" },
      { label: "Dev → Test", state: "ok" },
      { label: "Prod (approval)", state: "warn" },
    ],
    note: "Same steps every time — no manual copying",
  },
  {
    kind: "rows",
    icon: GitPullRequest,
    title: "Pull request policy",
    tag: "main",
    rows: [
      { label: "Minimum reviewers", value: "1 approval", state: "ok" },
      { label: "Build must pass", value: "Required", state: "ok" },
      { label: "Linked work item", value: "Required", state: "ok" },
      { label: "Direct pushes to main", value: "Blocked", state: "bad" },
    ],
  },
  {
    kind: "rows",
    icon: FlaskConical,
    title: "Data tests",
    tag: "dbt",
    rows: [
      {
        label: "orders.order_id",
        sub: "unique · not_null",
        value: "Pass",
        state: "ok",
      },
      {
        label: "orders.amount",
        sub: "accepted range",
        value: "Pass",
        state: "ok",
      },
      {
        label: "customers → orders",
        sub: "relationships",
        value: "Pass",
        state: "ok",
      },
      {
        label: "fx_rates freshness",
        sub: "< 24 hours",
        value: "Warn",
        state: "warn",
      },
    ],
  },
  {
    kind: "tiles",
    icon: Layers,
    title: "Environments",
    tiles: [
      { label: "Dev", value: "Feature work", sub: "Each engineer isolated" },
      { label: "Test", value: "Integration", sub: "Prod-like data" },
      { label: "Prod", value: "Locked", sub: "Pipeline deploys only" },
      {
        label: "Config",
        value: "Per environment",
        sub: "No hard-coded values",
      },
    ],
  },
  {
    kind: "rows",
    icon: Rocket,
    title: "Recent deployments",
    tag: "Prod",
    rows: [
      {
        label: "Order-level revenue model",
        sub: "Tue 2:14 PM",
        value: "4m 38s",
        state: "ok",
      },
      {
        label: "Store hierarchy fix",
        sub: "Mon 11:02 AM",
        value: "3m 51s",
        state: "ok",
      },
      {
        label: "Inventory snapshot pipeline",
        sub: "Fri 3:40 PM",
        value: "4m 12s",
        state: "ok",
      },
    ],
    note: "Small changes, shipped daily",
  },
]);
