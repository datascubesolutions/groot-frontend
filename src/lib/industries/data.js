/**
 * Industries content — single source of truth for /industries and every
 * /industries/[slug] page (hub cards, detail pages, sitemap, metadata).
 *
 * Copy is taken from the previous industry pages, the industries hub and the
 * case studies already published on the service pages. Exceptions are marked
 * `// NEW COPY — review`.
 *
 * Icons are lucide-react names (strings) so this file stays importable from
 * server code (metadata, sitemap) without pulling in React components.
 */

/* ─── Related services (existing pages) ─────────────────────────────────── */
export const SERVICES = {
  strategy: {
    label: "Enterprise Data Strategy",
    href: "/services/define-your-roadmap/enterprise-data-strategy",
    desc: "A Fabric strategy that aligns stakeholders, justifies investment, and guides implementation.",
  },
  maturity: {
    label: "Maturity Assessment",
    href: "/services/define-your-roadmap/maturity-assessment",
    desc: "Know where you stand across six dimensions — with evidence, not assumptions.",
  },
  integration: {
    label: "Data Integration",
    href: "/services/build-your-foundation/data-integration",
    desc: "Reliable pipelines that bring every source system into one governed Lakehouse.",
  },
  modernization: {
    label: "Data Modernization",
    href: "/services/build-your-foundation/data-modernization",
    desc: "Move legacy platforms to Microsoft Fabric without disrupting the business.",
  },
  foundation: {
    label: "Foundation Build",
    href: "/services/build-your-foundation/foundation-build",
    desc: "A secure, governed Fabric foundation your security team will approve.",
  },
  executive: {
    label: "Executive Analytics",
    href: "/services/decision-intelligence/executive-analytics",
    desc: "Power BI dashboards designed for executive decision-making and board reporting.",
  },
  semantic: {
    label: "Semantic Modeling",
    href: "/services/decision-intelligence/semantic-modeling",
    desc: "Consistent DAX measures and one version of the truth across every report.",
  },
  selfService: {
    label: "Self-Service Enablement",
    href: "/services/decision-intelligence/self-service-enablement",
    desc: "Governed self-service with certified datasets and workspace guardrails.",
  },
  ai: {
    label: "AI That Ships",
    href: "/services/ai-that-ships",
    desc: "AI and ML use cases taken all the way to production.",
  },
};

/* ─── Case studies already published on the site ────────────────────────── */
export const CASE_STUDIES = {
  fleetCommand: {
    industry: "Construction & Fleet",
    title: "How we optimized fleet logistics for a multi-regional contractor",
    situation:
      "A prominent infrastructure company with a fleet of over 1,400 active heavy machines lacked centralized visibility. Regional divisions acted independently, leasing duplicate equipment while similar company-owned assets sat idle.",
    solution: [
      "Samsara API: real-time coordinates, engine diagnostics and activity streams",
      "Microsoft Fabric OneLake matching telematics with ERP lease contracts",
      "Threshold alerts when rented machinery sits idle for over 72 hours",
      "Central safety dashboard mapping harsh driving events to coaching queues",
    ],
    stats: [
      { value: "$180K", label: "Overruns prevented in first quarter" },
      { value: "15%", label: "Fewer safety violations" },
    ],
  },
  rentalOverruns: {
    industry: "Construction & Fleet",
    href: SERVICES.executive.href,
    title:
      "40% reduction in rental overruns through real-time equipment utilization tracking",
    situation:
      "A construction company didn't know how efficiently their equipment and fleet vehicles were being used. Rental equipment often sat idle, or exceeded contracted hours resulting in overage fees.",
    solution: [
      "Samsara API Integration to Fabric Lakehouse",
      "Utilization Analytics vs rented hours",
      "Executive Dashboard with safety rankings",
    ],
    stats: [
      { value: "40%", label: "Reduction in overruns" },
      { value: "$180K", label: "Saved on purchases" },
    ],
  },
  fireProtection: {
    industry: "Construction & Fleet",
    href: SERVICES.strategy.href,
    title:
      "How we built a data strategy for a multi-company construction group",
    situation:
      "A PE-backed fire protection contractor had grown through acquisition. Five regional business units, each with their own ERP, different job costing practices, and no consolidated financial view.",
    solution: [
      'Current state: 7 source systems and 14 definitions of "revenue" mapped',
      "Target state on Microsoft Fabric with OneLake and a Power BI semantic model",
      "Business case: $340K annual savings, 18-month payback period",
    ],
    stats: [
      { value: "2h", label: "Board deck generation" },
      { value: "16w", label: "To Phase 1 value" },
    ],
  },
  boardPrep: {
    industry: "Private Equity & M&A",
    href: SERVICES.executive.href,
    title:
      "Board prep time reduced from 4 hours to 30 minutes with automated executive dashboards",
    situation:
      "A PE portfolio CFO spent 4+ hours before every board meeting compiling performance data from three acquired companies into PowerPoint with different ERPs.",
    solution: [
      "Single executive Power BI dashboard",
      "Drill-through by portfolio company (P&L)",
      "One-click PowerPoint export",
    ],
    stats: [
      { value: "30 Min", label: "Board prep time" },
      { value: "24h", label: "Max data latency" },
    ],
  },
  qboClients: {
    industry: "Financial Services",
    href: SERVICES.semantic.href,
    title:
      "Scalable financial reporting for 200+ clients using a parameterized semantic model",
    situation:
      "A financial services provider managed accounting for over 200 businesses using QuickBooks. They couldn't give clients direct QBO access, build 200 reports, or share one report.",
    solution: [
      "Centralized Data Layer via SQL Server",
      "Single Parameterized Semantic Model with RLS",
      "Self-Service Portal for secure client access",
    ],
    stats: [
      { value: "200+", label: "Clients served" },
      { value: "0", label: "Manual effort per client" },
    ],
  },
  wealthSecurity: {
    industry: "Financial Services",
    href: SERVICES.foundation.href,
    title: "How we built a secure data foundation for a wealth management firm",
    situation:
      "A regional wealth management firm needed to unify Salesforce, portfolio management systems, and market feeds. Their CISO halted the Fabric project because there was no documented plan for securing PII, managing workspace sprawl, or controlling compute costs.",
    solution: [
      "Tenant configuration disabling external sharing and enforcing private links",
      "Hub-and-spoke workspaces with SQL row- and column-level security",
      "Purview scanning for SSNs and account numbers with sensitivity labels",
      "Azure DevOps CI/CD — no direct developer write access to Production",
    ],
    stats: [
      { value: "100%", label: "PII identified and masked" },
      { value: "2 wks", label: "To CISO approval" },
    ],
  },
  aasMaturity: {
    industry: "Technology & SaaS",
    href: SERVICES.maturity.href,
    title: "How we helped a PE-backed software company find their gaps",
    situation:
      "A PE-backed software company had invested in Azure Analysis Services for enterprise data modeling. Refresh failures were increasing, autoscaling wasn't working, and the BI team was frustrated managing AAS alongside Power BI.",
    solution: [
      "Assessment across technology, analytics, governance and organization",
      "Recommendation to migrate from Azure Analysis Services to Microsoft Fabric",
      "Migration engagement leaving the BI team self-sufficient",
    ],
    stats: [
      { value: "3x", label: "Faster refresh" },
      { value: "8w", label: "To migrate" },
    ],
  },
  utilization: {
    industry: "Technology & SaaS",
    href: SERVICES.selfService.href,
    title:
      "15% increase in billable utilization through self-service resource visibility dashboards",
    situation:
      "A professional services firm lacked visibility into resource utilization. The BI team spent most of their time building one-off reports for different managers.",
    solution: [
      "Certified Operations Dataset (utilization, timesheets)",
      "Workspace Governance (Prod vs Dev)",
      "4-hour custom workshop for managers",
    ],
    stats: [
      { value: "15%", label: "Billable utilization increase" },
      { value: "98%", label: "Timesheet compliance" },
    ],
  },
};
const CS = CASE_STUDIES;

/* ─── Short results (from the previous industries hub) ──────────────────── */
export const RESULTS = [
  {
    code: "CS-01",
    industry: "private-equity-ma",
    title: "3 ERPs → 1 Truth: Close in 3 Days",
    client: "PE-Backed Portfolio Co.",
    impact: "10d → 3d",
    description:
      "Microsoft Fabric Lakehouse unifying SAP, NetSuite & QuickBooks with full Purview lineage.",
  },
  {
    code: "CS-02",
    industry: "construction-fleet",
    title: "15% Fewer Safety Incidents via Driver Analytics",
    client: "PE-Backed Construction Co.",
    impact: "−15%",
    description:
      "Real-time safety dashboard on Microsoft Fabric tracking harsh braking & speeding.",
  },
  {
    code: "CS-03",
    industry: "construction-fleet",
    title: "$180K Prevented in Rental Overruns — Q1",
    client: "Construction Co. (Large Fleet)",
    impact: "$180K",
    description:
      "Fleet management on Microsoft Fabric with threshold-triggered rental alerts.",
  },
  {
    code: "CS-04",
    industry: "financial-services",
    title: "200+ QuickBooks Clients from One Semantic Model",
    client: "Financial Services Firm",
    impact: "200+",
    description:
      "Parameterized Power BI model serving all QBO accounts via dynamic filtering.",
  },
  {
    code: "CS-05",
    industry: "financial-services",
    title: "Automated Vendor Spend Categorization",
    client: "PE-Backed Portfolio Co.",
    impact: "90%+",
    description:
      "Microsoft Fabric Notebooks for automated vendor classification & Power BI consolidation.",
  },
  {
    code: "CS-06",
    industry: "construction-fleet",
    title: "AR Aging Dashboards Drive Proactive Collections",
    client: "Construction Company",
    impact: "AR",
    description:
      "Power BI + Fabric AR dashboards showing age buckets, trends & priorities.",
  },
];

/* ─── Industries ────────────────────────────────────────────────────────── */
export const INDUSTRIES = [
  {
    slug: "private-equity-ma",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Private Equity & M&A",
    short: "PE & M&A",
    icon: "Building2",
    summary:
      "Post-acquisition data integration, portfolio consolidation & unified multi-ERP reporting. First company in 10–12 weeks, subsequent acquisitions in 2–3 weeks.",
    stat: { value: "2–3 wk", label: "Acquisition onboarding" },
    meta: {
      title: "Private Equity & M&A Analytics",
      description:
        "Turn fragmented portfolio company data into unified performance dashboards. Post-merger integration and value creation on Microsoft Fabric.",
    },
    hero: {
      eyebrow: "Industries • Private Equity & M&A",
      title: ["Private Equity", "& M&A"],
      description:
        "You bought the thesis. Now you need to visualize the reality. Turn fragmented portco data into unified performance dashboards and accelerate the hold period.",
      cta: "Discuss Your Portfolio",
    },
    capabilitiesTitle: "Accelerating the hold period.",
    capabilities: [
      {
        icon: "SearchCheck",
        title: "Due Diligence",
        desc: "Go beyond the data room. Rapidly assess target company data maturity, identify analytical gaps, and quantify the technology investment required to execute the value creation plan post-close.",
      },
      {
        icon: "Merge",
        title: "Post-Merger Integration (PMI)",
        desc: "Stop managing integrations in Excel. We deploy rapid Azure/Fabric landing zones to consolidate reporting across newly merged entities in weeks, not months, establishing a single source of truth for the new leadership team.",
      },
      {
        icon: "TrendingUp",
        title: "Portfolio Company Value Creation",
        desc: "Execute specific use cases defined in the thesis: pricing optimization, customer churn prediction, or working capital dashboards. We provide the specialized data engineering talent your portco might not have in-house.",
      },
    ],
    useCases: [
      {
        title: "Pricing Optimization",
        desc: "Identify margin leakage and cross-sell opportunities across disparate quoting and ERP systems in newly acquired companies. Harmonize product catalogs mathematically to surface immediate EBITDA improvements.",
      },
      {
        title: "Unified Executive Dashboards",
        desc: "Standardized Power BI reporting packs that provide operating partners with instant visibility into portfolio performance, removing dependency on manual portco updates and endless spreadsheet wrestling.",
      },
    ],
    caseStudies: [CS.boardPrep],
    services: ["executive", "integration", "strategy"],
    cta: {
      title: "Ready to execute your data thesis?",
      text: "Stop waiting for portfolio companies to build data capabilities organically. Deploy specialized talent to accelerate value creation.",
      label: "Get in Touch",
    },
    contact: "pe-ma",
    visual: "portfolio",
  },
  {
    slug: "construction-fleet",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Construction & Fleet",
    short: "Construction",
    icon: "HardHat",
    summary:
      "Fleet analytics, equipment utilization, job-site inventory & safety dashboards with real-time Power BI on Microsoft Fabric.",
    stat: { value: "15%", label: "Safety improvement" },
    meta: {
      title: "Construction & Fleet Analytics",
      description:
        "Turn telematics and project data into bottom-line performance: fleet utilization, rental overrun alerts, margin protection and safety analytics on Microsoft Fabric.",
    },
    hero: {
      eyebrow: "Industries • Construction & Fleet",
      title: ["Construction", "& Fleet"],
      description:
        "Turn telematics and project data into bottom-line performance. We architect high-fidelity pipelines that track fleet utilization, eliminate rental overruns, and defend critical project margins.",
      cta: "Optimize Your Fleet",
    },
    capabilitiesTitle: "Operating with precision.",
    capabilities: [
      {
        icon: "MapPinned",
        title: "Connected Sites",
        desc: "Integrate structured ERP data with unstructured field reports and IoT sensor data to create a real-time digital twin of your construction sites.",
      },
      {
        icon: "ShieldCheck",
        title: "Margin Protection",
        desc: "Don't wait until month-end to realize a project is bleeding cash. Real-time semantic models unite labor costs, material spend, and change orders so managers can course-correct instantly.",
      },
      {
        icon: "Truck",
        title: "Fleet Telematics Ecosystem",
        desc: "Connect natively to Samsara, Geotab, or OEM APIs. Ingest coordinate, fuel, and diagnostic data into unified lakes to build predictive maintenance pipelines.",
      },
    ],
    useCases: [
      {
        title: "Equipment Utilization & Allocation",
        desc: "Track exact engine hours used versus hours rented. Dashboards automatically flag idle rented equipment across job sites, saving hundreds of thousands in unnecessary overage fees.",
        metric: "Potential savings: $180K / qtr",
      },
      {
        title: "Driver Safety & Telematics",
        desc: "Build enterprise safety rankings aggregating harsh braking, speeding, and camera-event data from Samsara/Geotab into customized executive scorecards for regional safety managers.",
        metric: "Safety rating improvement",
      },
    ],
    caseStudies: [CS.fleetCommand, CS.rentalOverruns, CS.fireProtection],
    services: ["executive", "integration", "strategy"],
    cta: {
      title: "Don't fly blind on your job sites.",
      text: "If you lack visibility into your major cost drivers — equipment, materials, and labor — it's time to build a professional-grade telemetry and ERP integration.",
      label: "Optimize Your Fleet",
    },
    contact: "construction",
    visual: "fleet",
  },
  {
    slug: "financial-services",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Financial Services",
    short: "FinServ",
    icon: "Landmark",
    summary:
      "Multi-client reporting platforms, profitability analysis & scalable semantic models serving hundreds of clients from one data foundation.",
    stat: { value: "200+", label: "Clients, one model" },
    meta: {
      title: "Financial Services Analytics",
      description:
        "Modernize legacy systems into secure, real-time analytics for banking, wealth and insurance on Microsoft Fabric — prioritizing governance and compliance.",
    },
    hero: {
      eyebrow: "Industries • Financial Services",
      title: ["Governance", "Without Gridlock."],
      description:
        "Modernize monolithic risk and reporting systems while exceeding infosec requirements. Build resilient data foundations on Microsoft Fabric.",
      cta: "Discuss Compliance",
    },
    capabilitiesTitle: "Precision that stands up to regulatory scrutiny.",
    capabilities: [
      {
        icon: "Gauge",
        title: "Risk & Capital Reporting",
        desc: "Consolidate exposure data into near real-time Executive Power BI dashboarding, eliminating overnight batch processing limits.",
      },
      {
        icon: "Merge",
        title: "Post-Merger Visibility",
        desc: "Rapidly virtualize reporting between merged institutions before full data-layer integration is complete.",
      },
      {
        icon: "Users",
        title: "Customer 360 & Next Best Action",
        desc: "Unify CRM, transaction, and behavioral data to power AI models that recommend the right financial product to the right customer.",
      },
    ],
    useCases: [],
    caseStudies: [CS.qboClients, CS.wealthSecurity],
    services: ["semantic", "foundation", "modernization"],
    cta: {
      title: "Migrate with confidence.",
      text: "Move off legacy platforms into modern Microsoft Fabric environments without interrupting daily operations.",
      label: "Get in Touch",
    },
    contact: "financial-services",
    visual: "risk",
  },
  {
    slug: "technology-saas",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Technology & SaaS",
    short: "Tech & SaaS",
    icon: "Cloud",
    summary:
      "Product usage analytics, customer health scoring & Fabric migrations from legacy Analysis Services with improved refresh times.",
    stat: { value: "3x", label: "Faster refresh" },
    meta: {
      title: "Technology & SaaS Analytics",
      description:
        "Scale your SaaS data architecture with embedded analytics, customer health scoring and automated board packs on Microsoft Fabric.",
    },
    hero: {
      eyebrow: "Industries • Technology & SaaS",
      title: ["Technology", "& SaaS"],
      description:
        "Stop running board reporting from product database replicas. We design scalable analytics architectures that separate operational workloads from analytical models.",
      cta: "Discuss Your Data Stack",
    },
    capabilitiesTitle: "Analytics built to scale with you.",
    capabilities: [
      {
        icon: "LayoutDashboard",
        title: "Embedded Analytics",
        desc: "Productize your data by embedding Power BI into your SaaS offering, creating new revenue streams.",
      },
      {
        icon: "HeartPulse",
        title: "Customer Success Operations",
        desc: "Merge product usage telemetry with Salesforce/HubSpot to predict churn and target interventions.",
      },
      {
        icon: "FileBarChart",
        title: "Board Pack Automation",
        desc: "Automate ARR, NRR, and CAC reporting directly from billing systems to eliminate month-end manual assembly.",
      },
    ],
    useCases: [],
    caseStudies: [CS.aasMaturity, CS.utilization],
    services: ["maturity", "modernization", "selfService"],
    cta: {
      title: "Separate product data from board data.",
      text: "Stop running board reporting from product database replicas. Let's design an analytics architecture that scales with you.", // NEW COPY — review (title); text adapted from hero
      label: "Discuss Your Data Stack",
    },
    contact: "technology-saas",
    visual: "saas",
  },
  {
    slug: "manufacturing",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Manufacturing & Supply Chain",
    short: "Manufacturing",
    icon: "Factory",
    summary:
      "Connect the shop floor to the top floor: ERP consolidation, real-time OEE and end-to-end traceability on Microsoft Fabric.",
    stat: null,
    meta: {
      title: "Manufacturing & Supply Chain Analytics",
      description:
        "Connect the shop floor to the top floor. ERP consolidation, real-time OEE, traceability, inventory optimization and yield analysis on Microsoft Fabric.",
    },
    hero: {
      eyebrow: "Industries • Manufacturing",
      title: ["Manufacturing", "& Supply Chain"],
      description:
        "Connect the shop floor to the top floor. We build centralized data foundations that optimize production yields, slash supply chain bottlenecks, and unify siloed ERPs.",
      cta: "Connect Your Supply Chain",
    },
    capabilitiesTitle: "Engineering across the value chain.",
    capabilities: [
      {
        icon: "Layers",
        title: "ERP Consolidation",
        desc: "Extracting logic out of locked legacy systems (SAP, Oracle, Epicor) into a scalable Azure Lakehouse, creating a unified semantic model across global operations.",
      },
      {
        icon: "Settings",
        title: "Overall Equipment Effectiveness (OEE)",
        desc: "Stream data from IoT devices natively into Fabric to calculate Real-Time OEE. Move from reactive maintenance to predictive insights, reducing unexpected downtime.",
      },
      {
        icon: "Route",
        title: "End-to-End Traceability",
        desc: "Tracing serialized inventory from raw material procurement to finished goods delivery. We architect supply chain control towers that give executives complete visibility over inventory levels and logistics performance in real time.",
      },
    ],
    useCases: [
      {
        title: "Inventory Optimization",
        desc: "Reduce working capital by intelligently balancing stock levels. We build models that analyze historical consumption, lead times, and demand signals to prescribe optimized safety stock per SKU.",
      },
      {
        title: "Yield & Scrap Analysis",
        desc: "Connect quality management systems with production data to pinpoint exactly which batches, machines, or environmental conditions are correlating with increased scrap rates.",
      },
    ],
    caseStudies: [],
    services: ["integration", "modernization", "ai"],
    cta: {
      title: "Modernize your manufacturing data.",
      text: "Stop running your production lines on outdated Excel reports. Let's architect a scalable, real-time data foundation.",
      label: "Connect Your Supply Chain",
    },
    contact: "manufacturing",
    visual: "oee",
  },
  {
    slug: "medical-device",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Medical Device Manufacturing",
    short: "Medical Device",
    icon: "Stethoscope",
    summary:
      "Production analytics, quality compliance & supply chain visibility with Azure AI Foundry for anomaly detection and predictive maintenance.",
    stat: { value: "Real-Time", label: "Quality monitoring" },
    meta: {
      title: "Medical Device Manufacturing Analytics",
      description:
        "Production analytics, quality compliance and supply chain visibility for medical device manufacturers, with Azure AI Foundry anomaly detection and predictive maintenance.",
    },
    hero: {
      eyebrow: "Industries • Medical Device",
      title: ["Medical Device", "Manufacturing"],
      description:
        "Production analytics, quality compliance & supply chain visibility — with Azure AI Foundry for anomaly detection and predictive maintenance.",
      cta: "Discuss Your Quality Data",
    },
    // NEW COPY — review: the previous page duplicated the Manufacturing page.
    capabilitiesTitle: "Quality you can prove, production you can see.",
    capabilities: [
      {
        icon: "Activity",
        title: "Production Analytics",
        desc: "Unify MES, ERP and line sensor data in Microsoft Fabric to track yield, throughput and first-pass quality per line, shift and lot — in near real time instead of end-of-month spreadsheets.",
      },
      {
        icon: "ClipboardCheck",
        title: "Quality & Compliance Visibility",
        desc: "Bring nonconformances, CAPAs and complaint data into one governed model with Purview lineage, so quality teams can trace every number back to its source when auditors ask.",
      },
      {
        icon: "PackageSearch",
        title: "Supply Chain Visibility",
        desc: "Connect supplier, component lot and inventory data to see which lots went into which finished devices, and where supply risk is building before it stops a line.",
      },
    ],
    useCases: [
      {
        title: "Anomaly Detection",
        desc: "Azure AI Foundry models flag unusual process readings and quality drift early, so engineers investigate a trend before it becomes a nonconforming batch.",
      },
      {
        title: "Predictive Maintenance",
        desc: "Equipment telemetry and maintenance history feed models that predict failures, letting teams schedule maintenance around production instead of reacting to downtime.",
      },
    ],
    caseStudies: [],
    services: ["ai", "foundation", "integration"],
    cta: {
      title: "Modernize your medical device manufacturing data.",
      text: "Give production, quality and supply chain teams one trusted, audit-ready view of the data they already have.", // NEW COPY — review
      label: "Discuss Your Quality Data",
    },
    contact: "medical-device",
    visual: "quality",
  },
  {
    slug: "healthcare-lifesciences",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Healthcare & Life Sciences",
    short: "Healthcare",
    icon: "HeartPulse",
    summary:
      "HIPAA-compliant data architectures that unify clinical, operational and financial data on Microsoft Fabric.",
    stat: null,
    meta: {
      title: "Healthcare & Life Sciences Analytics",
      description:
        "Unify clinical, operational, and financial data with secure, HIPAA-compliant architectures on Microsoft Fabric: EMR integration, RCM and capacity planning.",
    },
    hero: {
      eyebrow: "Industries • Healthcare",
      title: ["Healthcare", "& Life Sciences"],
      description:
        "Unify clinical, operational, and financial data. We build secure, HIPAA-compliant data architectures on Microsoft Fabric that enable better patient outcomes and clinical efficiency.",
      cta: "Discuss Your Architecture",
    },
    capabilitiesTitle: "Precision engineering for healthcare.",
    capabilities: [
      {
        icon: "ShieldCheck",
        title: "Secure By Design",
        desc: "HIPAA compliance isn't an afterthought. We implement robust row-level security, Purview data classifications, and Azure Entra ID policies to ensure PHI remains strictly protected across all pipelines.",
      },
      {
        icon: "Workflow",
        title: "EMR Integration Architecture",
        desc: "Stop manually extracting data from Epic, Cerner, or proprietary clinic systems. We establish automated ingestion patterns leveraging FHIR standards and APIs to build a unified Lakehouse architecture.",
      },
      {
        icon: "LineChart",
        title: "Clinical & Financial Visibility",
        desc: "Break down the silos between clinical outcomes and revenue cycle management. We build certified semantic models that allow hospital executives and clinic directors to understand cost-of-care dynamically.",
      },
    ],
    useCases: [
      {
        title: "Revenue Cycle Management (RCM)",
        desc: "Identify denial trends, optimize coding practices, and forecast cash flow by tracking claims from origination to remittance across complex payer networks.",
      },
      {
        title: "Provider Capacity Planning",
        desc: "Optimize clinic schedules, predict no-shows, and align staffing with patient demand using predictive modeling layered on top of your central Fabric architecture.",
      },
    ],
    caseStudies: [],
    services: ["foundation", "integration", "semantic"],
    cta: {
      title: "Modernize your healthcare data.",
      text: "Stop fighting with EMR exports. Let's design a compliant, scalable foundation on Microsoft Fabric that empowers both clinical and financial teams.",
      label: "Discuss Your Architecture",
    },
    contact: "healthcare",
    visual: "rcm",
  },
  {
    slug: "retail-ecommerce",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Retail & E-Commerce",
    short: "Retail",
    icon: "ShoppingBag",
    summary:
      "Omnichannel data strategy uniting Shopify, POS and marketing data to reveal true customer value and margin.",
    stat: null,
    meta: {
      title: "Retail & E-Commerce Analytics",
      description:
        "Unite Shopify, POS, and digital marketing data into a single Lakehouse: Customer 360, margin analytics, marketing mix modeling and pricing optimization.",
    },
    hero: {
      eyebrow: "Industries • Retail & E-Commerce",
      title: ["Retail", "& E-Commerce"],
      description:
        "Omnichannel data strategy. We unite fragmented Shopify, POS, and digital marketing data into a single Lakehouse to identify your most valuable customers and drive margin.",
      cta: "Unlock Omnichannel Value",
    },
    capabilitiesTitle: "Solving the fragmented customer journey.",
    capabilities: [
      {
        icon: "Users",
        title: "Customer 360",
        desc: "Stitching together e-commerce platforms, loyalty programs, in-store POS, and customer support tickets into a unified identity graph to understand true Customer Lifetime Value (CLV).",
      },
      {
        icon: "Percent",
        title: "Margin Analytics Architecture",
        desc: "Moving beyond top-line revenue reporting. We design semantic models that allocate digital ad spend, shipping costs, and return rates down to the individual SKU and order level, revealing your true profitability.",
      },
      {
        icon: "LayoutDashboard",
        title: "Omnichannel Executive Dashboards",
        desc: "Stop debating which number is right. We build certified Power BI applications that let executives drill down from high-level omnichannel metrics into specific regional or product category performance.",
      },
    ],
    useCases: [
      {
        title: "Marketing Mix Modeling",
        desc: "Ingest data from Meta, Google Ads, TikTok, and direct mail to calculate true Return on Ad Spend (ROAS) and optimize your cross-channel marketing budget allocation.",
      },
      {
        title: "Dynamic Pricing Optimization",
        desc: "Implement data pipelines that synthesize competitor pricing, inventory levels, and demand elasticity to recommend pricing adjustments that protect your margins.",
      },
    ],
    caseStudies: [],
    services: ["executive", "semantic", "ai"],
    cta: {
      title: "Stop operating in silos.",
      text: "When your e-commerce platform doesn't talk to your physical stores, you lose. Let's architect a unified data strategy that scales.",
      label: "Unlock Omnichannel Value",
    },
    contact: "retail",
    visual: "omnichannel",
  },
  {
    slug: "logistics-transport",
    accent: "#10b981", // fills, bars, dots
    accentDark: "#047857", // text & buttons on light backgrounds (AA contrast)
    name: "Logistics & Transport",
    short: "Logistics",
    icon: "Truck",
    summary:
      "End-to-end supply chain visibility: routing, carrier performance and warehouse efficiency in unified dashboards.",
    stat: null,
    meta: {
      title: "Logistics & Transport Analytics",
      description:
        "Gain end-to-end supply chain visibility: route optimization, carrier performance and warehouse efficiency with real-time data integration on Microsoft Fabric.",
    },
    hero: {
      eyebrow: "Industries • Logistics & Transport",
      title: ["Logistics", "& Transport"],
      description:
        "Gain end-to-end visibility into your supply chain. We integrate fragmented routing, warehousing, and shipping data into unified dashboards.",
      cta: "Discuss Your Logistics",
    },
    capabilitiesTitle: "Every moving part, in one view.",
    capabilities: [
      {
        icon: "Route",
        title: "Route Optimization",
        desc: "Analyze historical routing data to improve delivery times and reduce fuel consumption.",
      },
      {
        icon: "BadgeCheck",
        title: "Carrier Performance",
        desc: "Score third-party carriers on on-time delivery rates, damage claims, and cost per mile.",
      },
      {
        icon: "Warehouse",
        title: "Warehouse Efficiency",
        desc: "Monitor picking rates, inventory accuracy, and labor efficiency in real time.",
      },
    ],
    useCases: [],
    caseStudies: [],
    services: ["integration", "executive", "ai"],
    cta: {
      title: "See your whole supply chain.",
      text: "We integrate fragmented routing, warehousing, and shipping data into unified dashboards.", // title NEW COPY — review
      label: "Discuss Your Logistics",
    },
    contact: "logistics",
    visual: "routes",
  },
];

/** @param {string} slug */
export const getIndustry = (slug) => INDUSTRIES.find((i) => i.slug === slug);
/** @param {string} slug */
export const industryPath = (slug) => `/industries/${slug}`;
