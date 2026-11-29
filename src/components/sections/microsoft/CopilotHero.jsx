// @ts-nocheck
"use client";

/* Microsoft Copilot — hero, feature band and benefit previews.
   The visual is a Copilot answer inside Teams that respects permissions,
   taken from the page's field-service case study. */

import {
  Bot,
  FileText,
  GraduationCap,
  Lock,
  MessageSquare,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import {
  FloatChip,
  ProductBand,
  ProductHero,
  VisualCard,
  withVisuals,
} from "./ProductHero";

function CopilotVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <VisualCard
        icon={MessageSquare}
        title="Teams · #project-riverside"
        sub="Copilot with your SharePoint and project system"
        badge={
          <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[11px] font-semibold text-[#0067B8]">
            Copilot
          </span>
        }
      >
        <div className="space-y-3 lg-short:space-y-2.5">
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-[#0067B8] px-4 py-2.5 text-[13px] text-white">
            What&apos;s the status of the Riverside job, and is anything
            blocked?
          </div>
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate-700 shadow-sm">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#0067B8]">
              <Sparkles className="h-3.5 w-3.5" /> Project status agent
            </p>
            Riverside is{" "}
            <strong className="text-slate-900">78% complete</strong>. Sprinkler
            rough-in passed inspection Tuesday. One blocker: the fire pump
            delivery moved to Friday.
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                "Project system · Riverside",
                "SharePoint · Inspection log",
              ].map((s) => (
                <span
                  key={s}
                  className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  <FileText className="h-3 w-3" /> {s}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2.5">
            <span className="flex items-center gap-2 text-[12px] font-semibold text-slate-700">
              <Lock className="h-3.5 w-3.5 text-[#0067B8]" /> Answer limited to
              what this user can open
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">
              Permissions respected
            </span>
          </div>
        </div>
      </VisualCard>
      <FloatChip className="-right-4 -top-5">
        <Users className="h-4 w-4 text-[#0067B8]" />
        Subcontractors: <span className="text-slate-500">bid data hidden</span>
      </FloatChip>
      <FloatChip className="-bottom-6 -left-6" delay={1.25}>
        <Zap className="h-4 w-4 text-[#0067B8]" />
        Status report drafted{" "}
        <span className="text-slate-500">· 2+ hrs saved weekly</span>
      </FloatChip>
    </div>
  );
}

export function CopilotHero({ stack } = {}) {
  return (
    <ProductHero
      stack={stack}
      logo="/svg/copilot-icon.svg"
      eyebrow="Microsoft Copilot · Deployment & Custom Agents"
      srPrefix="Microsoft Copilot deployment"
      title={["AI that knows", "your business."]}
      lead="Deploy it right, and people use it. Deploy it wrong, and it becomes expensive shelfware. We prepare your data, permissions and people so Copilot sticks."
      cta={{
        label: "Get a Copilot Readiness Assessment",
        href: "/contact?service=copilot-assessment",
      }}
      secondary={{ label: "Explore Copilot", href: "#why-copilot" }}
      trust={[
        [Shield, "Respects your existing permissions"],
        [Bot, "Custom agents for your workflows"],
        [GraduationCap, "Adoption program — not shelfware"],
      ]}
      visual={<CopilotVisual />}
    />
  );
}

export function CopilotBand() {
  return (
    <ProductBand
      id="copilot-band"
      label="Copilot, end to end"
      items={[
        [Sparkles, "Microsoft 365 Copilot"],
        [Bot, "Copilot Studio Agents"],
        [MessageSquare, "Teams & Outlook"],
        [FileText, "SharePoint Knowledge"],
        [ShieldCheck, "Permission Boundaries"],
        [GraduationCap, "Adoption Program"],
      ]}
    />
  );
}

export const CopilotBenefits = withVisuals([
  {
    kind: "tiles",
    icon: MessageSquare,
    title: "Where Copilot shows up",
    tiles: [
      {
        label: "Teams",
        value: "Meeting recaps",
        sub: "Action items, decisions",
      },
      { label: "Outlook", value: "Email drafts", sub: "From thread context" },
      { label: "Word", value: "Reports", sub: "From your documents" },
      { label: "Excel", value: "Analysis", sub: "Plain-language questions" },
    ],
  },
  {
    kind: "chat",
    icon: FileText,
    title: "Grounded in your content",
    q: "What's our policy for working on live sprinkler systems?",
    a: "Live work requires a signed impairment form and a fire watch. The full procedure is in section 4 of the safety handbook.",
    sources: ["SharePoint · Safety handbook", "Policy library"],
  },
  {
    kind: "rows",
    icon: Lock,
    title: "Permission check",
    tag: "Before rollout",
    rows: [
      {
        label: "Bid pricing library",
        sub: "Shared with 'Everyone'",
        value: "Fixed",
        state: "ok",
      },
      {
        label: "HR records site",
        sub: "Broken inheritance",
        value: "Fixed",
        state: "ok",
      },
      {
        label: "Subcontractor portal",
        sub: "External guests",
        value: "Scoped",
        state: "ok",
      },
      {
        label: "Finance team drive",
        sub: "Review pending",
        value: "In review",
        state: "warn",
      },
    ],
  },
  {
    kind: "flow",
    icon: Bot,
    title: "Custom agent",
    tag: "Copilot Studio",
    steps: [
      { label: "Question in Teams" },
      { label: "Project status agent", state: "ok" },
      { label: "Project system" },
      { label: "Answer + source", state: "ok" },
    ],
    note: "Built for one workflow — project status lookup",
  },
  {
    kind: "rows",
    icon: Workflow,
    title: "Automations",
    tag: "Power Automate",
    rows: [
      {
        label: "Weekly status report",
        sub: "Drafted every Friday from project data",
        value: "On",
        state: "ok",
      },
      {
        label: "Inspection follow-ups",
        sub: "Tasks created from meeting recaps",
        value: "On",
        state: "ok",
      },
      {
        label: "Invoice reminders",
        sub: "Pilot with finance team",
        value: "Pilot",
        state: "warn",
      },
    ],
  },
  {
    kind: "rows",
    icon: ShieldCheck,
    title: "Enterprise controls",
    tag: "Microsoft 365",
    rows: [
      { label: "Data stays in your tenant", value: "Yes", state: "ok" },
      { label: "Prompts not used to train models", value: "Yes", state: "ok" },
      { label: "Sensitivity labels honored", value: "Yes", state: "ok" },
      { label: "Audit log of Copilot activity", value: "Enabled", state: "ok" },
    ],
  },
]);
