// @ts-nocheck
"use client";

/* Foundation Build — sections below the hero, rendered with the shared
   service sub-page sections. All copy and figures from the original page. */

import {
  CaseStudiesSection as SharedCases,
  CtaSection as SharedCta,
  DeliverablesSection as SharedDeliverables,
  FaqSection as SharedFaq,
  ProblemSection as SharedProblem,
  ProcessSection as SharedProcess,
} from "@/components/services/SubServiceSections";
import {
  Boxes,
  CloudCog,
  Database,
  FolderOpen,
  LineChart,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const PROBLEMS = [
  {
    icon: ShieldAlert,
    tone: "rose",
    stat: "50",
    statLabel: "workspaces — and no clear idea who can see PII",
    title: "Security by Accident",
    body: "You turned on Microsoft Fabric and started building. Now you have 50 workspaces, data shared everywhere, and no clear idea who has access to PII. Without a proactive security model using OneLake data access roles and Purview, your data is exposed.",
    fix: "OneLake data access roles and Purview from day one",
  },
  {
    icon: FolderOpen,
    tone: "amber",
    stat: "Zero",
    statLabel: "trust once users query raw, dirty data",
    title: 'The "Just Put It in the Lake" Mentality',
    body: "Data lakes quickly become data swamps when there's no structure. Without enforcing the Medallion Architecture (Bronze, Silver, Gold), business users query raw, dirty data and get wrong answers. Trust in the platform drops to zero.",
    fix: "Enforced Bronze, Silver and Gold layers",
  },
  {
    icon: LineChart,
    tone: "indigo",
    stat: "Surprise",
    statLabel: "Azure bill from burned compute credits",
    title: "Uncontrolled Costs",
    body: "Fabric capacity is powerful, but inefficient notebooks and poorly modeled data will burn through your compute credits rapidly. Without a cost management framework and optimization strategy, your Azure bill will surprise you.",
    fix: "Cost management framework with capacity alerts",
  },
];

const DELIVERABLES = [
  {
    icon: Boxes,
    title: "Workspace Architecture",
    text: "Structured workspace design separating Dev, Test, and Prod. Tenant-level configurations optimized for your industry.",
    tag: "Dev · Test · Prod",
  },
  {
    icon: Database,
    title: "Medallion Architecture",
    text: "Implementation of Bronze (raw), Silver (cleansed), and Gold (business) layers using Fabric Lakehouses or Warehouses.",
    tag: "Bronze → Silver → Gold",
  },
  {
    icon: ShieldCheck,
    title: "Security & Governance Model",
    text: "Purview integration, data sensitivity labels, OneLake security, and role-based access control (RBAC).",
    tag: "Labels + RBAC",
  },
  {
    icon: CloudCog,
    title: "CI/CD & DevOps",
    text: "Deployment pipelines configured with Azure DevOps/GitHub. Version control for notebooks, models, and pipelines.",
    tag: "Everything versioned",
  },
  {
    icon: LineChart,
    title: "Cost Management Framework",
    text: "Capacity planning, compute isolation strategies, and alerting so you never get a surprise bill.",
    tag: "No surprise bills",
  },
];

const STEPS = [
  {
    phase: "Phase 1",
    from: 1,
    to: 2,
    title: "Requirements & Design",
    desc: "Define security requirements, data domains, and organizational structure to design the workspace and capacity architecture.",
  },
  {
    phase: "Phase 2",
    from: 3,
    to: 4,
    title: "Core Infrastructure",
    desc: "Provision Fabric capacities, set up workspaces, create Lakehouses/Warehouses, and establish the Medallion structure.",
  },
  {
    phase: "Phase 3",
    from: 5,
    to: 6,
    title: "Security & Governance",
    desc: "Implement Entra ID groups, OneLake security, and Microsoft Purview data cataloging and lineage.",
  },
  {
    phase: "Phase 4",
    from: 7,
    to: 8,
    title: "DevOps & Handoff",
    desc: "Configure Git integration, deployment pipelines, runbooks, and train your platform administration team.",
  },
];

const CASES = [
  {
    code: "UC3",
    useCase: "Secure Data Foundation",
    metrics: [
      { value: "100%", label: "PII automatically identified and masked" },
      { value: "0", label: "Manual interventions for workspace provisioning" },
    ],
    situation:
      "A regional wealth management firm needed to unify data from Salesforce, portfolio management systems, and market feeds. But their CISO halted the Microsoft Fabric project because there was no documented plan for securing PII, managing workspace sprawl, or controlling compute costs. They had the license, but couldn't use it.",
    built: [
      [
        null,
        "Tenant-level configuration disabling external sharing and enforcing private links.",
      ],
      [
        null,
        "Hub-and-spoke workspace architecture (Central Lakehouse + Domain-specific Workspaces).",
      ],
      [
        null,
        "Medallion architecture using Fabric Warehouses for the Gold layer to enforce strict SQL-based row-level and column-level security.",
      ],
      [
        null,
        "Microsoft Purview integration to automatically scan for SSNs, account numbers, and apply sensitivity labels that carried through to Power BI.",
      ],
      [
        null,
        "Azure DevOps CI/CD pipelines ensuring no developer had direct write access to Production.",
      ],
    ],
    industry: {
      href: "/industries/financial-services",
      label: "Financial Services",
    },
    outcome:
      "The CISO approved the architecture within two weeks. The data engineering team now deploys changes through automated pipelines. Business analysts securely query the Gold layer without any risk of exposing underlying PII. The foundation is set for their AI Copilot initiatives.",
  },
];

const FAQS = [
  {
    q: "Do we need Microsoft Purview?",
    a: "If you handle PII, financial data, or healthcare information, yes. Purview provides the governance, classification, and lineage required to use Fabric safely at an enterprise level. We configure this integration.",
  },
  {
    q: "What is the Medallion Architecture?",
    a: "It's a data design pattern: Bronze (raw, ingested data), Silver (cleaned, filtered, augmented data), and Gold (business-level aggregates ready for reporting). It ensures data quality and performance.",
  },
  {
    q: "Can you fix our existing Fabric setup?",
    a: "Yes. If you started building but hit a wall with security, performance, or organization, we can perform a remediation architecture project to refactor your current setup into best practices.",
  },
];

const RELATED = [
  {
    href: "/services/build-your-foundation/data-modernization",
    title: "Data Modernization",
    note: "Move legacy platforms to Fabric",
  },
  {
    href: "/services/build-your-foundation/data-integration",
    title: "Data Integration",
    note: "Pipelines from every source system",
  },
  {
    href: "/services/decision-intelligence/semantic-modeling",
    title: "Semantic Modeling",
    note: "One version of every metric",
  },
];

export const ProblemSection = () => (
  <SharedProblem
    title="Why platforms become swamps."
    intro="Three ways a Fabric rollout goes wrong without a foundation — and what we put in place instead."
    problems={PROBLEMS}
  />
);
export const DeliverablesSection = () => (
  <SharedDeliverables
    intro="Five pieces of a production-grade Fabric foundation, handed over to your platform team."
    items={DELIVERABLES}
  />
);
export const ProcessSection = () => (
  <SharedProcess
    intro="Eight weeks in four two-week phases — design, infrastructure, security, then DevOps and handoff."
    weeks={8}
    steps={STEPS}
  />
);
export const CaseStudiesSection = () => (
  <SharedCases
    eyebrow="Real example"
    title="How we built a secure data foundation for a financial services firm"
    cases={CASES}
  />
);
export const FaqSection = () => <SharedFaq faqs={FAQS} related={RELATED} />;
export const CtaSection = () => (
  <SharedCta
    title="Build it right the first time."
    text="Don't turn your data lake into a swamp. Let's architect a secure, governed foundation for your AI and analytics initiatives."
    cta="Schedule a Foundation Assessment"
    href="/contact?service=foundation"
  />
);
