// @ts-nocheck
"use client";

/* Azure Data Infrastructure — hero, feature band and benefit previews.
   The visual is a hub-and-spoke network where every data service sits behind
   a private endpoint (taken from the page's healthcare case study). */

import {
  Code2,
  Database,
  FileCode,
  GitBranch,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Network,
  Server,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  FloatChip,
  ProductBand,
  ProductHero,
  VisualCard,
  withVisuals,
} from "./ProductHero";

const SPOKES = [
  { icon: Server, name: "Databricks", note: "No public IP" },
  { icon: HardDrive, name: "ADLS Gen2", note: "Private Link" },
  { icon: Database, name: "Azure SQL", note: "Private endpoint" },
  { icon: KeyRound, name: "Key Vault", note: "Private endpoint" },
];

function NetworkVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <VisualCard
        icon={Network}
        title="Analytics landing zone"
        sub="Hub and spoke · defined in Terraform"
        badge={
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
            0 public endpoints
          </span>
        }
      >
        <div className="mb-4 flex items-center justify-center lg-short:mb-3">
          <div className="flex items-center gap-3 rounded-xl border-2 border-[#0067B8]/30 bg-blue-50/70 px-5 py-3">
            <Shield className="h-5 w-5 text-[#0067B8]" />
            <div>
              <p className="text-[13px] font-semibold text-slate-900">
                Hub VNet
              </p>
              <p className="text-[11px] text-slate-600">
                Firewall · forced tunneling to on-prem
              </p>
            </div>
          </div>
        </div>
        <div className="relative grid grid-cols-2 gap-3">
          <span className="pointer-events-none absolute -top-4 left-1/2 h-4 w-px bg-slate-300" />
          {SPOKES.map((s) => (
            <div
              key={s.name}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 shadow-sm lg-short:py-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-600">
                <s.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-slate-900">
                  {s.name}
                </p>
                <p className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <Lock className="h-3 w-3" /> {s.note}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2.5 lg-short:mt-3">
          <span className="font-mono text-[11px] text-slate-600">
            terraform plan
          </span>
          <span className="font-mono text-[11px] font-semibold text-emerald-700">
            No changes. Infrastructure matches.
          </span>
        </div>
      </VisualCard>
      <FloatChip className="-right-4 -top-5">
        <ShieldCheck className="h-4 w-4 text-[#0067B8]" />
        Azure Policy: <span className="text-slate-500">deny public IPs</span>
      </FloatChip>
      <FloatChip className="-bottom-6 -left-6" delay={1.25}>
        <Users className="h-4 w-4 text-[#0067B8]" />
        Entra ID groups{" "}
        <span className="text-slate-500">· least-privilege RBAC</span>
      </FloatChip>
    </div>
  );
}

export function AzureHero({ stack } = {}) {
  return (
    <ProductHero
      stack={stack}
      logo="/svg/azure-2.svg"
      eyebrow="Microsoft Azure · Data Infrastructure"
      srPrefix="Azure data infrastructure consulting"
      title={["Secure foundations", "for analytics."]}
      lead="Storage, networking, security — configured for enterprise analytics. Private by default, defined as code, and approved by your security team."
      cta={{
        label: "Get an Infrastructure Assessment",
        href: "/contact?service=azure-assessment",
      }}
      secondary={{ label: "Explore Azure", href: "#why-azure" }}
      trust={[
        [Lock, "Private endpoints — no public exposure"],
        [Code2, "Everything defined in Terraform or Bicep"],
        [Layers, "Storage and compute sized for analytics"],
      ]}
      visual={<NetworkVisual />}
    />
  );
}

export function AzureBand() {
  return (
    <ProductBand
      id="azure-band"
      label="Azure data foundation"
      items={[
        [Lock, "Private Endpoints"],
        [Network, "Hub & Spoke VNets"],
        [HardDrive, "ADLS Gen2"],
        [Users, "Entra ID RBAC"],
        [FileCode, "Terraform / Bicep"],
        [ShieldCheck, "Azure Policy"],
      ]}
    />
  );
}

export const AzureBenefits = withVisuals([
  {
    kind: "rows",
    icon: Lock,
    title: "Data services",
    tag: "Private",
    rows: [
      {
        label: "ADLS Gen2 · analytics",
        sub: "Private Link",
        value: "No public access",
        state: "ok",
      },
      {
        label: "Azure SQL · warehouse",
        sub: "Private endpoint",
        value: "No public access",
        state: "ok",
      },
      {
        label: "Databricks workspace",
        sub: "Secure cluster connectivity",
        value: "No public IP",
        state: "ok",
      },
      {
        label: "Key Vault",
        sub: "Private endpoint",
        value: "No public access",
        state: "ok",
      },
    ],
  },
  {
    kind: "rows",
    icon: Layers,
    title: "Resource organization",
    tag: "Analytics",
    rows: [
      {
        label: "rg-analytics-hub",
        sub: "Networking, firewall, DNS",
        value: "Shared",
        state: "off",
      },
      {
        label: "rg-analytics-data-prod",
        sub: "Storage, SQL, Databricks",
        value: "Prod",
        state: "ok",
      },
      {
        label: "rg-analytics-data-dev",
        sub: "Mirrors prod, smaller SKUs",
        value: "Dev",
        state: "warn",
      },
      {
        label: "Tags",
        sub: "owner · cost-center · environment",
        value: "Enforced",
        state: "ok",
      },
    ],
  },
  {
    kind: "tiles",
    icon: HardDrive,
    title: "Storage layout",
    tag: "ADLS Gen2",
    tiles: [
      { label: "Bronze", value: "/raw", sub: "Landed as-is" },
      { label: "Silver", value: "/clean", sub: "Validated" },
      { label: "Gold", value: "/curated", sub: "Business-ready" },
      {
        label: "Lifecycle",
        value: "Cool after 90d",
        sub: "Lower storage cost",
      },
    ],
  },
  {
    kind: "rows",
    icon: Server,
    title: "Compute sizing",
    tag: "Right-sized",
    rows: [
      {
        label: "ETL cluster",
        sub: "Autoscale 2–8 nodes",
        value: "Auto-terminate 20m",
        state: "ok",
      },
      {
        label: "SQL warehouse",
        sub: "Scales with query load",
        value: "Paused off-hours",
        state: "ok",
      },
      {
        label: "Dev cluster",
        sub: "Single node",
        value: "Auto-terminate 10m",
        state: "ok",
      },
    ],
  },
  {
    kind: "flow",
    icon: Network,
    title: "Network path",
    tag: "Forced tunneling",
    steps: [
      { label: "Power BI" },
      { label: "Gateway", state: "ok" },
      { label: "Hub firewall", state: "ok" },
      { label: "Private endpoint", state: "ok" },
      { label: "Data" },
    ],
    note: "Traffic never crosses the public internet",
  },
  {
    kind: "code",
    icon: GitBranch,
    title: "Infrastructure as code",
    tag: "Terraform",
    lines: [
      'module "storage" {',
      '  source            = "./modules/adls"',
      "  public_access     = false",
      "  private_endpoint  = true",
      "  tags              = local.tags",
      "}",
      "",
      "# reviewed in a pull request, applied by pipeline",
    ],
  },
]);
