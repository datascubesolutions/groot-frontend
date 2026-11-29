// @ts-nocheck
"use client";

/* Data Integration — sections below the hero, rendered with the shared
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
  AlertCircle,
  BookOpen,
  Database,
  FileSpreadsheet,
  RefreshCw,
  Workflow,
} from "lucide-react";

const PROBLEMS = [
  {
    icon: FileSpreadsheet,
    tone: "rose",
    stat: "4 hrs",
    statLabel: "every week, exporting and cleaning by hand",
    title: "The Export-to-Excel Workflow",
    body: 'Data exists in your ERP. But the only way to get it into Power BI is: run a report, download to Excel, clean up the headers, upload to SharePoint. Someone does this every week. It takes 4 hours. This is your "integration."',
    fix: "Scheduled Data Factory pipeline — no manual exports",
  },
  {
    icon: AlertCircle,
    tone: "amber",
    stat: "1 laptop",
    statLabel: "running the script critical dashboards depend on",
    title: "The One-Time Load That Became Critical",
    body: 'Someone did a one-time data pull for a board presentation. It worked, so it became the "official" process. Now critical Power BI dashboards depend on a Python script that runs on someone\'s laptop.',
    fix: "Production pipeline with monitoring and Teams alerts",
  },
  {
    icon: RefreshCw,
    tone: {
      bar: "bg-indigo-500",
      text: "text-indigo-700",
      soft: "bg-indigo-50",
    },
    stat: "6 hrs",
    statLabel: "nightly full reload — now on 15M rows",
    title: "Full Refresh at Scale",
    body: "The Data Factory pipeline does a full refresh every night — truncate and reload. It worked with 100K rows. Now you have 15M rows. The refresh takes 6 hours and blocks morning reports. You need incremental loads, but the pipeline wasn't built for CDC.",
    fix: "Parameterized, incremental (CDC) loads",
  },
];

const DELIVERABLES = [
  {
    icon: Workflow,
    title: "Integration Architecture",
    text: "Documented approach for each source: connectivity method, refresh pattern, schedule, and monitoring approach.",
    tag: "One spec per source",
  },
  {
    icon: Database,
    title: "Data Factory Pipelines",
    text: "Production pipelines that extract, load, and transform data into your Fabric Lakehouse. Parameterized and incremental.",
    tag: "Into your Lakehouse",
  },
  {
    icon: Activity,
    title: "Monitoring & Alerting",
    text: "Pipeline monitoring integrated with Teams or your incident system. You know when something fails within minutes.",
    tag: "Alerts in minutes",
  },
  {
    icon: BookOpen,
    title: "Documentation & Runbooks",
    text: "Technical documentation: data flows, Notebook transformation logic, schedules, and troubleshooting procedures.",
    tag: "Your team can run it",
  },
];

const STEPS = [
  {
    phase: "Phase 1",
    from: 1,
    to: 2,
    title: "Discovery",
    desc: "Analyze source systems: data structures, volumes, API capabilities, refresh requirements.",
  },
  {
    phase: "Phase 2",
    from: 2,
    to: 6,
    title: "Pipeline Development",
    desc: "Build pipelines iteratively, starting with priority sources. Each integration tested and validated.",
  },
  {
    phase: "Phase 3",
    from: 6,
    to: 7,
    title: "Testing & Optimization",
    desc: "Test under production conditions: full volumes, concurrent loads, failure scenarios.",
  },
  {
    phase: "Phase 4",
    from: 7,
    to: 8,
    title: "Deployment & Handoff",
    desc: "Deploy to production, configure monitoring, train your team.",
  },
];

const CASES = [
  {
    code: "UC1",
    useCase: "Credit Card Spend Normalization",
    title: "How we automated vendor spend categorization with Fabric Notebooks",
    metrics: [
      { value: "$180K", label: "Spend fragmentation identified" },
      {
        value: "Self-serve",
        label: "Categorization updates by business users",
      },
    ],
    situation:
      'A construction company\'s procurement team struggled with credit card spend analysis. Vendor names appeared in inconsistent formats across transactions — "Home Depot," "THE HOME DEPOT #4521," "HD Supply." This made it impossible to track total vendor spend, enforce preferred vendor usage, or analyze spending by category.',
    built: [
      [
        "Fabric Notebook Pipeline",
        "Python-based vendor name normalization using intelligent string matching and fuzzy logic.",
      ],
      [
        "Categorization Engine",
        "Automated Level 1 and Level 2 spend categorization.",
      ],
      [
        "Power BI Semantic Model",
        "Clean, categorized data landing in a semantic model for self-service analysis.",
      ],
      [
        "Power App for Exceptions",
        "Embedded Power App in Power BI allowing business users to normalize unmatched vendors.",
      ],
    ],
    tech: [
      "PySpark in Fabric Notebooks",
      "Levenshtein fuzzy matching",
      "SharePoint lookup tables",
      "Incremental: new transactions only",
    ],
    industry: {
      href: "/industries/construction-fleet",
      label: "Construction & Fleet",
    },
    outcome:
      "Unified view of vendor spend across all credit card transactions. Procurement identified $180K in spend fragmentation that could be consolidated to fewer vendors for volume discounts. Business users now self-serve categorization updates.",
  },
  {
    code: "UC2",
    useCase: "Inventory Management Dashboard",
    title: "How we built real-time inventory tracking across 12 job sites",
    metrics: [
      { value: "−25%", label: "Over-ordering" },
      { value: "−40%", label: "Project delays from material shortages" },
    ],
    situation:
      "A construction firm managed material inventory across 12 active job sites using Excel spreadsheets. Project managers tracked their own inventory locally. Central operations had no visibility into what materials existed where. Result: over-ordering at some sites while others delayed projects waiting for materials.",
    built: [
      [
        "Data Integration",
        "Connected procurement system, delivery tracking, and usage logs into Fabric Lakehouse.",
      ],
      [
        "Fabric Notebooks",
        "Transformation pipeline creating inventory snapshots with movement history.",
      ],
      [
        "Power BI Dashboard",
        "Real-time stock levels, reorder alerts, vendor delivery performance.",
      ],
      [
        "Mobile Access",
        "Power BI mobile app for project managers to check inventory on-site.",
      ],
    ],
    tech: [],
    industry: {
      href: "/industries/construction-fleet",
      label: "Construction & Fleet",
    },
    outcome:
      "Single source of truth for inventory across all sites. Over-ordering reduced 25%. Project delays from material shortages reduced 40%. Operations now redistributes excess materials between sites proactively.",
  },
];

const FAQS = [
  {
    q: "What source systems can you integrate?",
    a: "Common: ERPs (SAP, NetSuite, QuickBooks, Sage), CRMs (Salesforce, HubSpot, Dynamics 365), field service (ServiceTitan, Jobber), fleet (Samsara), and SaaS applications. If it has an API or database connection, we can integrate it.",
  },
  {
    q: "What about real-time streaming?",
    a: "Fabric Eventstream supports real-time patterns. But batch (daily/hourly) covers 90%+ of use cases and is simpler. We recommend streaming when business case justifies the complexity.",
  },
  {
    q: "What about systems with poor data quality?",
    a: "Common problem. We build data quality checks into pipelines: null detection, range validation, referential integrity. Bad data gets flagged, not silently loaded.",
  },
];

const RELATED = [
  {
    href: "/services/build-your-foundation/foundation-build",
    title: "Foundation Build",
    note: "Workspaces, security, governance",
  },
  {
    href: "/services/build-your-foundation/data-modernization",
    title: "Data Modernization",
    note: "Move legacy platforms to Fabric",
  },
  {
    href: "/services/decision-intelligence/semantic-modeling",
    title: "Semantic Modeling",
    note: "One version of every metric",
  },
];

export const ProblemSection = () => (
  <SharedProblem
    title="Why integration is harder than it looks."
    intro="Three patterns we find in almost every engagement — and what replaces each one."
    problems={PROBLEMS}
  />
);
export const DeliverablesSection = () => (
  <SharedDeliverables
    intro="Four things you keep after we leave — built to run in production, not just in a demo."
    items={DELIVERABLES}
  />
);
export const ProcessSection = () => (
  <SharedProcess
    intro="Eight weeks from discovery to handoff. Pipelines ship source by source, so value starts before the end."
    weeks={8}
    steps={STEPS}
  />
);
export const CaseStudiesSection = () => (
  <SharedCases title="Integrations in action." cases={CASES} />
);
export const FaqSection = () => <SharedFaq faqs={FAQS} related={RELATED} />;
export const CtaSection = () => (
  <SharedCta
    title="Connect your data to Microsoft Fabric."
    text="Stop exporting to Excel. Build Data Factory integrations that keep your Fabric Lakehouse current and consistent."
    cta="Schedule an Integration Conversation"
    href="/contact?service=integration"
  />
);
