// Content for the four service hub pages, rendered by
// src/components/services/ServiceHub.jsx. Copy is carried over verbatim from
// the previous per-page implementations.

export const SERVICE_HUBS = {
  "define-your-roadmap": {
    name: "Define Your Roadmap",
    metaKey: /** @type {const} */ ("serviceRoadmap"),
    contact: "/contact?service=roadmap",
    hero: {
      eyebrow: "Strategic clarity before first line of code",
      title: ["Define your", "Data & AI Roadmap."],
      lead: "Before you invest in Microsoft Fabric, Power BI, or Copilot — understand where you are, where you need to go, and what it actually takes to get there.",
      cta: "Start With an Assessment",
      visual: "roadmap",
    },
    situation: {
      eyebrow: "The friction",
      title: "Why roadmaps matter.",
      quote:
        "Every stalled data initiative shares a common origin: the team jumped straight to tools.",
      intro:
        "Someone provisioned a Microsoft Fabric capacity. Someone else started a Power BI pilot. IT set up an Azure Data Lake. Six months later, everyone's frustrated. The problem isn't the technology — nobody stopped to ask what the data landscape actually looks like, and where the gaps are between what we have and what we need.",
      cards: [
        {
          tag: "Expectation gap",
          title: "Leadership Frustration",
          desc: "The CFO asks why monthly close still takes 10 days. The CTO wonders why the data team can't deliver what the business needs. Marketing built their own analytics stack because they don't trust central IT.",
        },
        {
          tag: "Fragmentation",
          title: "Scattered Investments",
          desc: "A roadmap isn't a Gantt chart. It's the strategic foundation that turns scattered Azure investments into coordinated progress.",
        },
      ],
    },
    offerings: {
      title: "Three ways to gain clarity.",
      intro:
        "Three specific assessments to document your current state and design your target architecture.",
      items: [
        {
          code: "A",
          title: "Data & Analytics Maturity Assessment",
          duration: "3-4 weeks",
          desc: "A structured evaluation of capabilities across six dimensions. We interview stakeholders and score your current state with irrefutable evidence.",
          href: "/services/define-your-roadmap/maturity-assessment",
        },
        {
          code: "B",
          title: "Enterprise Data Strategy",
          duration: "5-8 weeks",
          desc: "A comprehensive strategy aligning Microsoft data investments with business outcomes. Target Fabric architecture, timelines, and business case.",
          href: "/services/define-your-roadmap/enterprise-data-strategy",
        },
        {
          code: "C",
          title: "Platform Evaluation",
          duration: "4-6 weeks",
          desc: "Objective assessment of Fabric vs Databricks vs Snowflake against your reality. TCO modeling and feature mapping—no vendor sales pitch.",
          href: "/services/define-your-roadmap/stack-evaluation",
        },
      ],
    },
    approach: {
      title: "How we build roadmaps that survive leadership changes.",
      steps: [
        {
          title: "Business First, Technology Second",
          desc: "We start with business outcomes, not Fabric features. The roadmap serves the business — Fabric is just how we get there.",
        },
        {
          title: "Stakeholder Alignment",
          desc: "We build roadmaps through workshops that surface competing priorities and political realities, building a plan that's actually achievable.",
        },
        {
          title: "Phased Implementation",
          desc: "Delivered in 90-day increments. You aren't locked into a 3-year plan—each phase provides value, informs the next, and gives options to adjust.",
        },
      ],
    },
    fit: {
      title: "Is this right for you?",
      scenarios: [
        {
          title: "The New Data Leader",
          text: "You inherited a mix of systems, Azure resources, and half-finished Power BI projects. You need a path forward.",
        },
        {
          title: "The PE Operating Partner",
          text: "Your firm just acquired a platform company. You need to assess data capabilities quickly and build an execution plan.",
        },
        {
          title: "Post-Acquisition Integration",
          text: "Overlapping ERPs, conflicting data definitions, and no unified reporting. The integration plan needs a data strategy.",
        },
      ],
      start: {
        title: "Initial catalyst.",
        steps: [
          {
            title: "Maturity Assessment",
            time: "3-4 weeks",
            desc: "Best if you need a clear baseline before making any decisions. We interview stakeholders and deliver a scored assessment.",
          },
          {
            title: "Strategy Workshop",
            time: "3 weeks",
            desc: "Best if you have a specific initiative in mind and need alignment. Facilitated workshop and synthesis.",
          },
          {
            title: "Full Roadmap Engagement",
            time: "6-10 weeks",
            desc: "Best if you need a comprehensive strategy. Target architecture, prioritized initiatives, and detailed roadmap.",
          },
        ],
      },
    },
    cta: {
      title: "Start with clarity.",
      text: "You don't need another Azure service. You need a plan. Let's build a roadmap that turns your Microsoft investments into coordinated action.",
      label: "Schedule a Roadmap Conversation",
    },
  },

  "build-your-foundation": {
    name: "Build Your Foundation",
    metaKey: /** @type {const} */ ("serviceFoundation"),
    contact: "/contact?service=foundation",
    hero: {
      eyebrow: "20+ Microsoft Fabric & Azure implementations",
      title: ["Build your", "Data Foundation", "On Microsoft Fabric."],
      lead: "Before dashboards. Before Copilot. Before AI. You need data that's unified in OneLake, governed with Purview, and trustworthy. We build that foundation.",
      cta: "Get a Foundation Assessment",
      visual: "blueprint",
    },
    situation: {
      eyebrow: "The situation",
      title: "Why foundations matter.",
      quote:
        "Tools on a weak foundation just create faster ways to get the wrong answer.",
      cards: [
        {
          title: "The Root Cause",
          desc: "Every Power BI dashboard nobody trusts, every Copilot that hallucinates, every AI initiative that stalls — trace it back far enough and you'll find the same root cause: the data foundation wasn't there. Data scattered across Azure storage accounts. No single source of truth — or five competing \"sources of truth.\" Governance added after problems surfaced.",
        },
        {
          title: "Tools Aren't Solutions",
          desc: "Microsoft Fabric doesn't fix this automatically. OneLake doesn't fix it. Power BI definitely doesn't fix it. Foundations take longer to build. They're less exciting than Copilot demos. But without them, everything else is noise.",
        },
      ],
    },
    offerings: {
      title: "Three ways to build on Microsoft Fabric.",
      items: [
        {
          code: "SVCS_01",
          title: "Data Modernization",
          duration: "12-20 weeks",
          desc: "Migrate from legacy systems to Microsoft Fabric. Whether you're moving off SQL Server 2012, Azure Synapse, or Azure Analysis Services — we handle the migration with minimal business disruption.",
          href: "/services/build-your-foundation/data-modernization",
        },
        {
          code: "SVCS_02",
          title: "Foundation Build",
          duration: "10-16 weeks",
          desc: "Build your data platform from scratch on Microsoft Fabric. Lakehouse with medallion architecture, Data Factory pipelines, Purview governance, security configuration, CI/CD with Azure DevOps — implemented production-ready from day one.",
          href: "/services/build-your-foundation/foundation-build",
        },
        {
          code: "SVCS_03",
          title: "Data Integration",
          duration: "4-8 weeks per source",
          desc: "Connect your source systems to Fabric. ERP, CRM, field service applications, REST APIs — we build the Data Factory pipelines that keep your Lakehouse current and consistent.",
          href: "/services/build-your-foundation/data-integration",
        },
      ],
    },
    approach: {
      title: "How we build Fabric foundations.",
      steps: [
        {
          title: "Governance From Day One",
          desc: "We don't build the Lakehouse and add governance later. Purview data catalog, sensitivity labels, lineage tracking, access policies — they're part of the initial implementation. Governance isn't a phase; it's a principle.",
        },
        {
          title: "Production-Ready Architecture",
          desc: "We build for production, not proof-of-concept. Proper Fabric workspaces (dev/test/prod), deployment pipelines, Notebook error handling, Data Factory monitoring, and documentation. You inherit a platform that won't collapse when the consultant leaves.",
        },
        {
          title: "Knowledge Transfer Built In",
          desc: "We don't create dependency. Every engagement includes architecture documentation, operational runbooks, and hands-on training for your Data Engineers and Power BI developers.",
        },
      ],
    },
    fit: {
      title: "Is this right for you?",
      scenarios: [
        {
          title: "The Modernization Mandate",
          text: "Legacy infrastructure approaching end-of-life. Fabric is the answer — you need a partner who can execute the migration.",
        },
        {
          title: "Post-Acquisition Integration",
          text: "You've acquired a company. You need a unified data platform in Fabric that consolidates without forcing source system changes.",
        },
        {
          title: "The Greenfield Opportunity",
          text: "You're starting fresh. No legacy constraints. You want to build on Fabric correctly the first time.",
        },
      ],
      start: {
        title: "Where to start.",
        steps: [
          {
            title: "Foundation Assessment",
            time: "2-3 weeks",
            desc: "Assess Azure state, design Fabric architecture, scope implementation.",
          },
          {
            title: "Proof of Value",
            time: "6-8 weeks",
            desc: "Demonstrate results before scaling. Implement one or two data sources and use cases.",
          },
          {
            title: "Full Implementation",
            time: "10-20 weeks",
            desc: "Complete Fabric foundation: Lakehouse, pipelines, Purview, security, CI/CD.",
          },
        ],
      },
    },
    cta: {
      title: "Build your Fabric foundation right.",
      text: "Your data foundation determines everything built on top of it. Let's make it solid — on Microsoft Fabric.",
      label: "Schedule a Foundation Conversation",
    },
  },

  "decision-intelligence": {
    name: "Decision Intelligence",
    metaKey: /** @type {const} */ ("serviceDecisionIntelligence"),
    contact: "/contact?service=decision-intelligence",
    hero: {
      eyebrow: "Data & strategy",
      title: ["Decision", "Intelligence."],
      lead: "Turn scattered data into a clear strategic advantage. We design executive analytics, standardized semantic models, and self-service enablement that allow leaders to trust the numbers and make decisions faster.",
      cta: "Discuss Strategy",
      visual: "dashboard",
    },
    situation: {
      eyebrow: "The problem",
      title: "You have data, but you don't have answers.",
      intro:
        'You deployed Power BI, but you are still arguing in board meetings about which dashboard is correct because Finance and Sales define "Revenue" differently.',
      cards: [
        {
          title: "Conflicting Numbers",
          desc: 'Different departments pull from different spreadsheets. Nobody knows which number is the "official" metric, leading to distrust in the data platform as a whole.',
        },
        {
          title: "Slow Time-to-Insight",
          desc: "When an executive asks a new question, it takes the data team three weeks to build a dashboard to answer it. The opportunity window closes before the data arrives.",
        },
      ],
    },
    offerings: {
      title: "What's included.",
      intro:
        "A comprehensive approach to building an intelligence layer your entire organization can trust.",
      items: [
        // `layer`, `deliverables` and `visual` feed the richer
        // DecisionIntelligenceHub; ServiceHub ignores them. Deliverables
        // mirror each sub-page's "What you get" section.
        {
          code: "01",
          title: "Executive Analytics",
          desc: "Actionable dashboards designed for C-level & VP leaders.",
          href: "/services/decision-intelligence/executive-analytics",
          layer: "Consume",
          visual: "execMobile",
          deliverables: [
            "Executive Power BI Suite",
            "Drill-Through Capability",
            "Automated Daily Refresh",
            "Board Export Package",
          ],
        },
        {
          code: "02",
          title: "Semantic Modeling",
          desc: "Centralized business logic for absolute truth.",
          href: "/services/decision-intelligence/semantic-modeling",
          layer: "Define",
          visual: "measure",
          deliverables: [
            "Certified Power BI Semantic Model",
            "Business Definitions Documentation",
            "Row-Level Security (RLS)",
            "Performance Optimization",
          ],
        },
        {
          code: "03",
          title: "Self-Service Enablement",
          desc: "Train business users to build safely on certified data.",
          href: "/services/decision-intelligence/self-service-enablement",
          layer: "Scale",
          visual: "catalog",
          deliverables: [
            "Fabric Workspace Governance",
            "Certified Dataset Foundation",
            "Governance Documentation",
            "Self-Service Training Program",
          ],
        },
      ],
    },
    // Published client results from the three sub-pages' case studies.
    proof: [
      {
        industry: "Private Equity & M&A",
        href: "/industries/private-equity-ma",
        service: "Executive Analytics",
        title:
          "Board prep time reduced from 4 hours to 30 minutes with automated executive dashboards",
        stats: [
          { value: "30 Min", label: "Board prep time" },
          { value: "24h", label: "Max data latency" },
        ],
      },
      {
        industry: "Financial Services",
        href: "/industries/financial-services",
        service: "Semantic Modeling",
        title:
          "Scalable financial reporting for 200+ clients using parameterized semantic model",
        stats: [
          { value: "200+", label: "Clients Served" },
          { value: "0", label: "Manual effort per client" },
        ],
      },
      {
        industry: "Technology & SaaS",
        href: "/industries/technology-saas",
        service: "Self-Service Enablement",
        title:
          "15% increase in billable utilization through self-service resource visibility dashboards",
        stats: [
          { value: "15%", label: "Billable Utilization Increase" },
          { value: "98%", label: "Timesheet Compliance" },
        ],
      },
    ],
    approach: {
      title: "Our approach.",
      steps: [
        {
          title: "Measure What Matters",
          desc: "We don't build generic reports. We align every visual and KPI directly to your strategic goals, ignoring vanity metrics.",
        },
        {
          title: "Single Version of Truth",
          desc: "By centralizing business logic in semantic models, we eliminate the 'spreadsheet wars' between departments.",
        },
        {
          title: "Adoption Focused",
          desc: "A dashboard is useless if nobody looks at it. We prioritize user experience, performance, and comprehensive training.",
        },
      ],
    },
    fit: {
      title: "Who this is for.",
      bullets: [
        "Organizations struggling with 'multiple versions of the truth'.",
        "Companies with conflicting departmental reports where metrics don't align.",
        "Teams experiencing slow time-to-insight when business questions arise.",
        "Leaders who want to transition from gut-feel decisions to data-backed strategy.",
      ],
      quoteCard: {
        quote: "We have Power BI but nobody uses it or trusts the data.",
        text: "If this sounds familiar, it's time to rethink your intelligence layer.",
        cta: "Explore Executive Analytics",
        href: "/services/decision-intelligence/executive-analytics",
      },
    },
    cta: {
      title: "Ready to trust your numbers?",
      text: "Stop arguing over data accuracy and start making informed decisions based on a singular unified architecture.",
      label: "Engage Groot",
    },
  },

  "ai-that-ships": {
    name: "AI That Ships",
    metaKey: /** @type {const} */ ("serviceAI"),
    contact: "/contact?service=ai",
    hero: {
      eyebrow: "Production AI — not demos",
      title: ["AI that", "actually ships.", "To production."],
      lead: "Theoretical AI is a cost center. We architect and deploy custom RAG agents, Copilot implementations, and enterprise ML models that move from notebook to live environment.",
      cta: "Deploy AI Now",
      secondary: "Talk to Our Engineers",
      visual: "terminal",
    },
    situation: {
      eyebrow: "The problem",
      title: "Why AI projects fail in the real world.",
      cards: [
        {
          title: "Data Security Flaw",
          desc: "The model summarizes the CEO's salary document for an intern. It ignored SharePoint permissions entirely. Public AI tools have no concept of your internal access controls.",
        },
        {
          title: "Hallucination Risk",
          desc: "Without RAG grounding in your actual data, the model confidently answers questions about company policy — with completely fabricated information. No one notices until damage is done.",
        },
        {
          title: "Integration Failure",
          desc: "The AI sits in a standalone web app nobody checks. It's not where your teams work. It generates zero business value because it was never embedded into existing workflows.",
        },
      ],
    },
    offerings: {
      title: "Four pillars of enterprise AI engineering.",
      items: [
        {
          code: "ARCH_01",
          title: "Custom RAG Agents",
          desc: "Retrieval-Augmented Generation grounded in your proprietary data. Chat interfaces that source from internal documents without exposing data to public models.",
        },
        {
          code: "SEC_01",
          title: "M365 Copilot Prep",
          desc: "We audit Entra ID and SharePoint permissions before enabling Copilot, preventing oversharing and securing sensitive data from unauthorized prompts.",
        },
        {
          code: "INFRA_01",
          title: "Azure AI Foundry",
          desc: "Azure AI Search, Azure OpenAI and Azure AI Foundry combined into scalable, enterprise-secured AI architectures deployed inside your private cloud.",
        },
        {
          code: "ENB_01",
          title: "Adoption & Prompting",
          desc: "We train your teams on effective prompts, build internal use case libraries, and drive the organizational change that makes AI actually stick.",
        },
      ],
    },
    approach: {
      title: "How we ship AI to production.",
      steps: [
        {
          title: "Secure the Foundation",
          desc: "Before any AI model touches your data, we ensure strict access controls and permissions are in place. Entra ID security trimming, sensitivity labels, governance — configured first, not as an afterthought. We don't index what shouldn't be seen.",
        },
        {
          title: "Ground in Reality",
          desc: "We connect models to your actual enterprise data using Azure AI Search and RAG architecture. SharePoint, Confluence, legacy systems — semantically indexed and queried. Answers are grounded in your own sources and cite them, which dramatically reduces hallucinations on topics your knowledge base covers.",
        },
        {
          title: "Ship to Production",
          desc: "We move past Jupyter notebooks. Scalable Azure Container Apps, Teams integrations, Prompt Flow monitoring, CI/CD pipelines — all documented and handed over. You get a live product, not a proof of concept that sits in staging forever.",
        },
      ],
    },
    caseStudy: {
      title: "Enterprise IT Helpdesk AI.",
      stats: [
        { value: "40%", label: "Ticket Deflection" },
        { value: "8s", label: "Avg Resolution" },
        { value: "0", label: "Data Leaks" },
        { value: "4h→8s", label: "Wait Time Drop" },
      ],
      built: [
        "Indexed SharePoint, Confluence, and legacy ticketing systems to create a unified, secure knowledge base inside Azure AI Search.",
        "Built a custom RAG chatbot deployed natively inside Microsoft Teams — accessible where employees already work, requiring zero behavior change.",
        "Implemented strict Entra ID security trimming so each user's context is limited to documents they're already permitted to read.",
        "Set up Azure Monitor dashboards and Prompt Flow tracing so the IT team owns the system — no ongoing consultant dependency.",
      ],
    },
    cta: {
      title: "Stop building demos. Ship production AI.",
      text: "Your competitors are deploying AI that works. Every week you spend in staging is a week they're ahead of you.",
      label: "Connect With Our Engineers",
    },
  },
  "scale-your-team": {
    name: "Scale Your Team",
    metaKey: /** @type {const} */ ("serviceTeam"),
    contact: "/contact?service=scale",
    hero: {
      eyebrow: "Microsoft Fabric & Power BI talent",
      title: ["Scale your", "Team."],
      lead: "Stop relying on expensive monolithic consultancies. We provide flexible, high-tier Microsoft Fabric and Power BI engineering talent that integrates directly into your existing team to accelerate delivery.",
      cta: "Hire Elite Talent",
      visual: "team",
    },
    situation: {
      eyebrow: "The challenge",
      title: "The consulting trap.",
      intro:
        "Traditional staffing agencies and global consultancies are structured to maximize their margins, not your delivery speed.",
      cards: [
        {
          title: "The Generalist Trap",
          desc: "You hire a large consultancy, and they staff your project with generalist developers who are learning Fabric on your dime. You need specialists who have actually built enterprise-grade data architectures, not people reading documentation for the first time.",
        },
        {
          title: 'The "B-Team" Switch',
          desc: "The consultancy pitches you with their senior architects, but once the contract is signed, they swap them out for junior resources. You're paying premium rates for entry-level execution, resulting in spaghetti code and architectural debt.",
        },
        {
          title: "Administrative Overhead",
          desc: "Traditional staffing agencies send you 40 resumes to review. You spend weeks interviewing candidates only to find out they don't actually understand DAX. You need pre-vetted, elite talent that can start contributing on day one.",
        },
      ],
    },
    offerings: {
      title: "Flexible augmentation models.",
      items: [
        {
          code: "POD_01",
          title: "Dedicated Engineering Pods",
          desc: "A cohesive unit of pre-assembled architects and engineers that integrate seamlessly into your agile workflow. They already know how to work together, so they deliver features instantly.",
        },
        {
          code: "AUG_01",
          title: "Staff Augmentation",
          desc: "Elite individual contributors specialized in Microsoft Fabric and Power BI that fill specific capability gaps on your existing team.",
        },
        {
          code: "ARC_01",
          title: "Fractional Architecture",
          desc: "Bring in a Principal Architect for 10 hours a week to validate technical designs, review code, and ensure your internal team is building on a solid foundation.",
        },
        {
          code: "MNT_01",
          title: "Mentorship & Capability Building",
          desc: "We don't build walled gardens. We actively upskill your internal team on Fabric best practices so they can own the platform long after the initial build is complete.",
        },
      ],
    },
    caseStudy: {
      eyebrow: "Case study: Enterprise migration",
      title: "Rescuing a failing Fabric migration.",
      stats: [
        { value: "4 Weeks", label: "To get the migration back on track" },
        {
          value: "Upskilled",
          label: "Internal team fully adopted best practices",
        },
      ],
      situation:
        "An internal team was struggling to migrate from Snowflake to Microsoft Fabric. They were 4 months behind schedule because they couldn't optimize the Lakehouse partitioning strategy, leading to massive compute costs and performance issues. Their engineers were learning on the fly.",
      built: [
        "Deployed a fractional Fabric Architect (10 hrs/week) to immediately redesign the workspace and Medallion architecture.",
        "Added 2 dedicated Data Engineers to accelerate notebook refactoring from Snowpark to PySpark.",
        "Kept the client's internal team as product owners while we provided the specialized technical muscle.",
      ],
    },
    cta: {
      title: "Expand your bandwidth.",
      text: "Plug proven architects and engineers directly into your sprints and accelerate your data initiatives.",
      label: "Hire Elite Talent",
    },
  },
};
