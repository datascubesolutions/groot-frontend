"use client";

/* Data Modernization — sections below the hero, rendered with the shared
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
  Activity,
  CloudCog,
  FileCheck,
  ListChecks,
  Network,
  ServerCrash,
  ShieldCheck,
  Target,
} from "lucide-react";

const PROBLEMS = [
  {
    icon: ServerCrash,
    tone: "rose",
    title: "The Migration Nobody Wants to Own",
    body: "Your data warehouse runs on SQL Server 2014 on-premises. Or Azure Synapse that felt like the right choice three years ago. Or Azure Analysis Services that Microsoft is clearly de-prioritizing.",
    points: {
      label: "What's missing",
      items: [
        "Clear migration path",
        "Confidence in avoiding disruption",
        "Modern data governance",
      ],
    },
    reality:
      'Everyone agrees Fabric is the future. But the migration project has been "next quarter" for years because the risk feels too high.',
  },
  {
    icon: Network,
    tone: "amber",
    title: "Hidden Dependencies Everywhere",
    body: "That legacy warehouse has 200+ Power BI reports pointing at it. Stored procedures that call other stored procedures. SSIS packages someone built in 2016.",
    points: {
      label: "The symptoms",
      items: [
        "Undocumented logic",
        "Spaghetti ADF pipelines",
        "Logic Apps chained blindly",
      ],
    },
    reality:
      "You can't migrate until you map everything — and mapping everything manually feels impossible.",
  },
  {
    icon: Activity,
    tone: "indigo",
    title: "The Business Can't Pause",
    body: "Finance can't wait. Monthly close happens. Power BI dashboards need to keep refreshing. You need to switch engines while the plane is flying.",
    points: {
      label: "The root cause",
      items: [
        "Lack of dual-write strategy",
        "Cost constraints on Azure",
        "Rigid business cycles",
      ],
    },
    reality:
      'A "big bang" migration over a weekend isn\'t realistic. But running parallel systems for months creates its own complexity and Azure cost.',
  },
];

const DELIVERABLES = [
  {
    icon: ListChecks,
    title: "Migration Assessment",
    text: "Complete inventory: tables, stored procedures, ADF pipelines, SSIS packages, Power BI reports, and downstream consumers. Nothing left behind.",
    tag: "Full inventory",
  },
  {
    icon: Target,
    title: "Target Architecture",
    text: "Lakehouse design with medallion architecture, workspace structure, security model, and integration patterns mapped to Microsoft Fabric.",
    tag: "Future state",
  },
  {
    icon: CloudCog,
    title: "Phased Migration Plan",
    text: "Balanced plan with cutover criteria, rollback procedures, and parallel running strategy. We migrate in waves to eliminate risk.",
    tag: "Step-by-step",
  },
  {
    icon: ShieldCheck,
    title: "Migrated Fabric Platform",
    text: "Your data migrated to Fabric Lakehouse with proper architecture, Purview governance, and documentation. Ready for Copilot and AI.",
    tag: "Deployment",
  },
  {
    icon: FileCheck,
    title: "Validated Migration",
    text: "Automated reconciliation between legacy and Fabric. We don't declare success until the numbers match perfectly.",
    tag: "No surprises",
  },
];

const STEPS = [
  {
    phase: "Phase 1",
    from: 1,
    to: 3,
    title: "Assessment & Planning",
    desc: "Inventory source systems, map dependencies, assess data quality. Design target Fabric architecture.",
  },
  {
    phase: "Phase 2",
    from: 4,
    to: 6,
    title: "Fabric Platform Build",
    desc: "Configure Fabric capacity, build Lakehouse with medallion architecture, set up workspaces and security.",
  },
  {
    phase: "Phase 3",
    from: 7,
    to: 16,
    title: "Iterative Migration",
    desc: "Migrate data in waves. Each wave: migrate → validate → parallel run → cutover. No wave starts until prior wave is stable.",
  },
  {
    phase: "Phase 4",
    from: 16,
    to: 20,
    title: "Cutover & Decommission",
    desc: "Final cutover, decommission legacy, transition support. Legacy turned off only after success criteria met.",
  },
];

const CASES = [
  {
    code: "UC4",
    useCase: "AAS Modernization",
    metrics: [
      { value: "3x", label: "Improvement in refresh performance" },
      { value: "100%", label: "Elimination of manual scaling runbooks" },
      { value: "85+", label: "Reports migrated without breaking changes" },
    ],
    situation:
      "A software company relied on Azure Analysis Services (AAS) for enterprise data modeling. But AAS was showing its age: no autoscaling, frequent refresh failures, complex disaster recovery, and increasing disconnect from Power BI Premium features. Leadership wanted to modernize to Microsoft Fabric.",
    extra: {
      label: "What we found",
      items: [
        "12 AAS models serving 85+ Power BI reports",
        "Complex DAX measures that needed preservation",
        "No documentation of refresh dependencies",
        "Two previous migration attempts had failed",
      ],
    },
    built: [
      [null, "Fabric workspace structure mirroring AAS model organization"],
      [null, "Migration using Power BI Service's AAS migration tool"],
      [null, "XMLA endpoint configuration for backward compatibility"],
      [null, "CI/CD pipeline with Azure DevOps for ongoing deployments"],
    ],
    industry: {
      href: "/industries/technology-saas",
      label: "Technology & SaaS",
    },
    outcome:
      "Migration completed in 8 weeks with zero business disruption. Autoscaling now handles peak loads automatically. Refresh failures dropped from weekly to zero. BI team can now leverage Power BI deployment pipelines and Fabric notebooks for advanced analysis.",
  },
];

const FAQS = [
  {
    q: "What platforms do you migrate from?",
    a: "Azure Analysis Services, Azure Synapse, SQL Server (on-prem or Azure), and custom Azure Data Lake implementations. We also consolidate multiple legacy sources into unified Fabric Lakehouses.",
  },
  {
    q: "How long does modernization take?",
    a: "A typical migration takes 12-20 weeks, depending on the number of dependent systems and reports. Complex environments with strict regulatory requirements may take slightly longer.",
  },
  {
    q: "What about our existing Power BI reports?",
    a: "We map all report dependencies during the assessment phase and ensure they continue working seamlessly. Switching to Fabric's Direct Lake mode often improves report performance with minimal changes required.",
  },
];

const RELATED = [
  {
    href: "/services/build-your-foundation/foundation-build",
    title: "Foundation Build",
    note: "Workspaces, security, governance",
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
    title="The cost of standing still."
    intro="Why modernizations fail — the three things that keep a Fabric migration stuck at “next quarter”."
    problems={PROBLEMS}
  />
);
export const DeliverablesSection = () => (
  <SharedDeliverables
    title="Complete modernization."
    intro="We don't just lift and shift. We architect, migrate, and validate every piece of your data estate to ensure a stable future on Microsoft Fabric."
    items={DELIVERABLES}
  />
);
export const ProcessSection = () => (
  <SharedProcess
    intro="Methodical, phased delivery — zero business disruption. Migration runs in waves, and legacy stays on until success criteria are met."
    weeks={20}
    steps={STEPS}
  />
);
export const CaseStudiesSection = () => (
  <SharedCases
    eyebrow="Real example"
    title="From AAS to Fabric"
    cases={CASES}
  />
);
export const FaqSection = () => <SharedFaq faqs={FAQS} related={RELATED} />;
export const CtaSection = () => (
  <SharedCta
    title="Modernize to Microsoft Fabric without disruption."
    text="Your legacy Azure services have served their purpose. Let's move to Fabric without breaking what's working."
    cta="Schedule a Migration Assessment"
    href="/contact?service=modernization"
    secondary={{
      label: "Explore Data Integration",
      href: "/services/build-your-foundation/data-integration",
    }}
  />
);
