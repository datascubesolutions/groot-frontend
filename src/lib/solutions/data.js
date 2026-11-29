// Solution plays for /solutions.
// Every proof point below is a case study already published on the site; each
// links to the page where that case lives. No new claims are introduced here.

import { CASE_STUDIES as CS, SERVICES } from "@/lib/industries/data";

export const SOLUTIONS = [
  {
    id: "finance-close",
    icon: "Calculator",
    title: "Close the books in days, not weeks",
    short: "Faster financial close",
    audience: "CFOs and finance teams running more than one ERP",
    symptoms: [
      "Month-end means days of exporting and reconciling by hand",
      "Three systems, three different versions of revenue",
      "Finance keeps its own “trust but verify” spreadsheet",
    ],
    build: [
      "Fabric Lakehouse unifying SAP, NetSuite and QuickBooks",
      "Medallion layers with full Purview lineage",
      "A finance semantic model with certified measures",
      "Automated daily refresh in place of manual exports",
    ],
    stack: ["Microsoft Fabric", "Data Factory", "Purview", "Power BI"],
    proof: {
      title: "PE portfolio company: 3 ERPs, 1 truth",
      metric: "10d → 3d",
      metricLabel: "Monthly close",
      stats: [],
      href: "/microsoft/fabric",
      linkLabel: "Read the Fabric case",
    },
    services: [SERVICES.integration, SERVICES.semantic],
  },
  {
    id: "board-reporting",
    icon: "Presentation",
    title: "Board-ready reporting, on demand",
    short: "Executive & board reporting",
    audience: "CEOs, CFOs and PE operating partners",
    symptoms: [
      "Hours compiling the board deck from several companies",
      "Numbers change between the draft and the meeting",
      "No way to drill from the portfolio down to one P&L",
    ],
    build: CS.boardPrep.solution.concat([
      "Refresh that keeps data under 24 hours old",
    ]),
    stack: ["Power BI", "Semantic model", "Microsoft Fabric"],
    proof: {
      title: CS.boardPrep.title,
      metric: "4h → 30m",
      metricLabel: "Board prep time",
      stats: CS.boardPrep.stats,
      href: "/industries/private-equity-ma",
      linkLabel: "See the PE & M&A work",
    },
    services: [SERVICES.executive, SERVICES.semantic],
  },
  {
    id: "acquisitions",
    icon: "Building2",
    title: "Integrate every acquisition faster",
    short: "Acquisition integration",
    audience: "PE firms and acquisitive, multi-company groups",
    symptoms: [
      "Every acquisition brings another ERP and another chart of accounts",
      "Business units can’t agree on what “revenue” means",
      "Each integration starts from scratch",
    ],
    build: CS.fireProtection.solution.concat([
      "A repeatable onboarding pattern for the next acquisition",
    ]),
    stack: ["Microsoft Fabric", "OneLake", "Power BI"],
    proof: {
      title: CS.fireProtection.title,
      metric: "16 wks",
      metricLabel: "To Phase 1 value",
      stats: [CS.fireProtection.stats[0]],
      href: SERVICES.strategy.href,
      linkLabel: "Read the strategy case",
    },
    services: [SERVICES.strategy, SERVICES.integration],
  },
  {
    id: "operations",
    icon: "Truck",
    title: "Put idle assets and overruns on the radar",
    short: "Operations & asset utilization",
    audience: "Operations leaders managing fleets and equipment",
    symptoms: [
      "Rented equipment sits idle past its contract",
      "Telematics data never meets the ERP",
      "Safety events are found after the fact",
    ],
    build: CS.rentalOverruns.solution,
    stack: ["Microsoft Fabric", "OneLake", "Power BI", "Samsara API"],
    proof: {
      title: CS.rentalOverruns.title,
      metric: "−40%",
      metricLabel: "Rental overruns",
      stats: [CS.rentalOverruns.stats[1]],
      href: "/industries/construction-fleet",
      linkLabel: "See the construction work",
    },
    services: [SERVICES.integration, SERVICES.executive],
  },
  {
    id: "governance",
    icon: "ShieldCheck",
    title: "Pass the audit — and the CISO review",
    short: "Security, governance & compliance",
    audience: "Compliance, security and data leaders",
    symptoms: [
      "Nobody can say for certain where PII lives",
      "Audit requests take weeks of manual digging",
      "Security halted the data platform until controls exist",
    ],
    build: CS.wealthSecurity.solution,
    stack: [
      "Microsoft Purview",
      "Microsoft Fabric",
      "Azure DevOps",
      "Entra ID",
    ],
    proof: {
      title: CS.wealthSecurity.title,
      metric: "100%",
      metricLabel: "PII identified and masked",
      stats: [CS.wealthSecurity.stats[1]],
      href: SERVICES.foundation.href,
      linkLabel: "Read the foundation case",
    },
    services: [SERVICES.foundation, SERVICES.maturity],
  },
  {
    id: "self-service",
    icon: "Users",
    title: "Self-service analytics that scales",
    short: "Governed self-service",
    audience: "BI teams buried under report requests",
    symptoms: [
      "The BI backlog never gets shorter",
      "Every manager wants a slightly different report",
      "There’s no safe way to share data with clients",
    ],
    build: CS.qboClients.solution,
    stack: ["Power BI", "Semantic model", "Row-level security"],
    proof: {
      title: CS.qboClients.title,
      metric: "200+",
      metricLabel: "Clients served from one model",
      stats: [CS.qboClients.stats[1]],
      href: SERVICES.semantic.href,
      linkLabel: "Read the semantic model case",
    },
    services: [SERVICES.selfService, SERVICES.semantic],
  },
  {
    id: "ai",
    icon: "Bot",
    title: "AI that reaches production",
    short: "Production AI & copilots",
    audience: "Leaders with AI pilots that never shipped",
    symptoms: [
      "Pilots never leave the notebook",
      "Security worries about what the model can see",
      "Users don’t trust the answers they get",
    ],
    build: [
      "RAG over SharePoint, Confluence and ticketing in Azure AI Search",
      "An assistant that lives natively in Microsoft Teams",
      "Entra ID security trimming on every answer",
      "Azure Monitor and Prompt Flow tracing, owned by your team",
    ],
    stack: [
      "Azure OpenAI",
      "Azure AI Search",
      "Prompt Flow",
      "Microsoft Teams",
    ],
    proof: {
      title: "Enterprise IT helpdesk AI",
      metric: "40%",
      metricLabel: "Ticket deflection",
      stats: [
        { value: "8s", label: "Average resolution" },
        { value: "0", label: "Data leaks" },
      ],
      href: SERVICES.ai.href,
      linkLabel: "Read the AI case",
    },
    services: [SERVICES.ai],
  },
  {
    id: "modernize",
    icon: "RefreshCcw",
    title: "Modernize legacy BI without the risk",
    short: "Platform modernization",
    audience: "Teams on SQL Server, Analysis Services or Synapse",
    symptoms: [
      "Refresh failures are becoming routine",
      "Capacity and autoscaling are a constant fight",
      "The platform depends on one or two people",
    ],
    build: CS.aasMaturity.solution,
    stack: ["Microsoft Fabric", "Power BI", "Azure"],
    proof: {
      title: CS.aasMaturity.title,
      metric: "3x",
      metricLabel: "Faster refresh",
      stats: [CS.aasMaturity.stats[1]],
      href: SERVICES.maturity.href,
      linkLabel: "Read the assessment case",
    },
    services: [SERVICES.maturity, SERVICES.modernization],
  },
];

/** Hero outcome board — headline numbers from the published cases above. */
export const OUTCOMES = [
  {
    value: "10d → 3d",
    label: "Monthly close",
    tag: "Finance",
    solution: "finance-close",
  },
  {
    value: "30 min",
    label: "Board prep, down from 4 hours",
    tag: "PE & M&A",
    solution: "board-reporting",
  },
  {
    value: "$180K",
    label: "Overruns prevented in Q1",
    tag: "Construction",
    solution: "operations",
  },
  {
    value: "200+",
    label: "Clients from one semantic model",
    tag: "FinServ",
    solution: "self-service",
  },
  {
    value: "3x",
    label: "Faster refresh after migration",
    tag: "Tech & SaaS",
    solution: "modernize",
  },
  {
    value: "2 wks",
    label: "To CISO approval",
    tag: "Wealth mgmt",
    solution: "governance",
  },
];

export const SOLUTION_FAQS = [
  {
    question: "Do we need Microsoft Fabric for these solutions?",
    answer:
      "Not always. Many start on what you already own — Power BI, Azure SQL, Synapse. Fabric earns its place when you’re unifying several sources or retiring legacy platforms. We assess first and recommend the smallest platform change that gets the outcome.",
  },
  {
    question: "We have several of these problems. Where do we start?",
    answer:
      "With the one that has a clear business owner and a measurable outcome. The assessment ranks your options by value and effort, so the first solution also lays the foundation for the next.",
  },
  {
    question: "How long until we see results?",
    answer:
      "A first solution is typically live within the 6–8 week proof-of-value phase. Full implementations run 10–20 weeks depending on the number of sources and governance requirements.",
  },
  {
    question: "Will our team be able to run it after you leave?",
    answer:
      "Yes. Every engagement includes architecture documentation, operational runbooks and hands-on training for your engineers and Power BI developers. We don’t build dependency.",
  },
];
