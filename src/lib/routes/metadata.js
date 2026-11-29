// @ts-nocheck
import { INDUSTRIES } from "@/lib/industries/data";

/**
 * Route metadata map for SEO tags and sitemap generation.
 */
export const ROUTE_METADATA = {
  home: {
    title: "Groot Analytics - Data Engineering & AI Solutions",
    description:
      "Turn messy data into intelligent decisions with modern data engineering, analytics, and AI implementation services.",
    path: "/",
    image: "/og-image.png",
    keywords: ["data engineering", "analytics consulting", "enterprise AI"],
    indexable: true,
    priority: 1.0,
    changeFrequency: "weekly",
  },
  about: {
    title: "About Groot Analytics",
    description:
      "Learn how Groot Analytics helps enterprises modernize data platforms and deliver measurable business outcomes with AI.",
    path: "/about",
    image: "/og-image.png",
    keywords: ["about groot analytics", "data and ai consulting company"],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  careers: {
    title: "Careers at Groot Analytics",
    description:
      "Join Groot Analytics and work on modern data, analytics, and AI projects that power enterprise transformation.",
    path: "/about/careers",
    image: "/og-image.png",
    keywords: ["data engineering jobs", "ai consulting careers"],
    indexable: true,
    priority: 0.7,
    changeFrequency: "weekly",
  },
  contact: {
    title: "Contact Groot Analytics",
    description:
      "Talk to Groot Analytics about your data engineering, BI, or AI initiatives and get an expert implementation plan.",
    path: "/contact",
    image: "/og-image.png",
    keywords: ["contact analytics consultant", "data engineering consultation"],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  services: {
    title: "Data, Analytics, and AI Services",
    description:
      "Explore Groot Analytics services spanning strategy, data foundation, decision intelligence, and AI delivery.",
    path: "/services",
    image: "/og-image.png",
    keywords: ["data services", "analytics services", "ai services"],
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
  },
  serviceRoadmap: {
    title: "Data & AI Roadmap Consulting for Microsoft Fabric",
    description:
      "Define your data and AI roadmap before investing in Microsoft Fabric, Power BI, or Copilot. Maturity assessments, enterprise data strategy, and platform evaluation.",
    path: "/services/define-your-roadmap",
    image: "/og-image.png",
    keywords: [
      "data strategy consulting",
      "data and AI roadmap",
      "Microsoft Fabric roadmap",
      "data maturity assessment",
    ],
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
  },
  serviceFoundation: {
    title: "Build Your Data Foundation on Microsoft Fabric",
    description:
      "Data modernization, Fabric foundation builds, and data integration — a governed OneLake foundation with Purview, built production-ready from day one.",
    path: "/services/build-your-foundation",
    image: "/og-image.png",
    keywords: [
      "Microsoft Fabric implementation",
      "data modernization",
      "OneLake",
      "data integration",
    ],
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
  },
  serviceDecisionIntelligence: {
    title: "Decision Intelligence: Executive Analytics & Semantic Models",
    description:
      "Executive analytics, standardized Power BI semantic models, and self-service enablement so leaders trust the numbers and decide faster.",
    path: "/services/decision-intelligence",
    image: "/og-image.png",
    keywords: [
      "decision intelligence",
      "executive analytics",
      "Power BI semantic model",
      "self-service BI",
    ],
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
  },
  serviceAI: {
    title: "Production AI on Azure: RAG Agents & Copilot",
    description:
      "Custom RAG agents, M365 Copilot readiness, and Azure AI Studio solutions engineered for production — secure, grounded, and embedded in your workflows.",
    path: "/services/ai-that-ships",
    image: "/og-image.png",
    keywords: [
      "enterprise RAG",
      "M365 Copilot readiness",
      "Azure OpenAI",
      "production AI",
    ],
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
  },
  serviceTeam: {
    title: "Microsoft Fabric & Power BI Team Augmentation",
    description:
      "Dedicated engineering pods, staff augmentation, and fractional architects for Microsoft Fabric and Power BI — specialists who integrate into your team from day one.",
    path: "/services/scale-your-team",
    image: "/og-image.png",
    keywords: [
      "Microsoft Fabric staff augmentation",
      "Power BI developers",
      "fractional data architect",
      "data engineering pods",
    ],
    indexable: true,
    priority: 0.85,
    changeFrequency: "monthly",
  },
  maturityAssessment: {
    // No brand suffix: the root layout's title template appends it.
    title: "Data Maturity Assessment for Microsoft Fabric & Azure",
    description:
      "Evaluate your data maturity across six dimensions. Groot Analytics delivers assessments that reveal gaps in your Microsoft Fabric, Power BI, and Azure analytics capabilities.",
    path: "/services/define-your-roadmap/maturity-assessment",
    image: "/og-image.png",
    keywords: [
      "data maturity assessment",
      "Microsoft Fabric assessment",
      "Azure analytics maturity",
      "Power BI governance assessment",
      "Fabric readiness",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  stackEvaluation: {
    title: "Stack Evaluation Service | Groot Analytics",
    description:
      "Assess your current data stack, uncover architecture gaps, and define a practical modernization roadmap with Groot Analytics.",
    path: "/services/define-your-roadmap/stack-evaluation",
    image: "/og-image.png",
    keywords: [
      "data stack evaluation",
      "modern data architecture assessment",
      "analytics modernization roadmap",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  industries: {
    title: "Industry Analytics Solutions",
    description:
      "See how Groot Analytics delivers domain-specific analytics and AI solutions across financial services, healthcare, retail, and more.",
    path: "/industries",
    image: "/og-image.png",
    keywords: ["industry analytics solutions", "vertical ai solutions"],
    indexable: true,
    priority: 0.9,
    changeFrequency: "monthly",
  },
  blog: {
    title: "Groot Analytics Blog",
    description:
      "Expert insights on modern data stacks, analytics engineering, and enterprise AI implementation.",
    path: "/blog",
    image: "/og-image.png",
    keywords: ["analytics blog", "data engineering insights", "ai strategy"],
    indexable: true,
    priority: 0.8,
    changeFrequency: "daily",
  },
  microsoftPowerBI: {
    title: "Power BI Consulting & Dashboard Development",
    description:
      "Dashboards people actually use. Groot Analytics builds certified Power BI semantic models, executive dashboards, row-level security and self-service enablement.",
    path: "/microsoft/power-bi",
    image: "/og-image.png",
    keywords: [
      "Power BI consulting",
      "Power BI semantic model",
      "Power BI dashboard development",
      "self-service analytics",
      "Power BI implementation",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  microsoftPurview: {
    title: "Microsoft Purview Data Governance & Implementation",
    description:
      "Govern your data estate with Microsoft Purview: data map, unified catalog, lineage, sensitivity labels and data quality. Audit-ready in 10 weeks.",
    path: "/microsoft/purview",
    image: "/og-image.png",
    keywords: [
      "Microsoft Purview",
      "data governance",
      "data lineage",
      "data catalog",
      "sensitive data classification",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  microsoftAzure: {
    title: "Azure Data Infrastructure & Architecture",
    description:
      "Enterprise foundation for your data platform. Azure networking, security, storage, and compute properly architected for analytics workloads.",
    path: "/microsoft/azure",
    image: "/og-image.png",
    keywords: [
      "Azure data infrastructure",
      "Azure landing zone",
      "Azure private endpoints",
      "Terraform Azure",
      "Azure architecture consulting",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  microsoftCopilot: {
    title: "Microsoft Copilot Deployment & Custom Agents",
    description:
      "Deploy Microsoft Copilot for adoption, not shelfware. M365 Copilot enablement, Copilot Studio agents, readiness assessments. 100+ rollouts.",
    path: "/microsoft/copilot",
    image: "/og-image.png",
    keywords: [
      "Microsoft Copilot deployment",
      "Copilot Studio agents",
      "Microsoft 365 Copilot readiness",
      "Copilot adoption",
      "Copilot consulting",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  microsoftDevOps: {
    title: "DataOps & Azure DevOps Implementation",
    description:
      "Engineering discipline for data teams. CI/CD pipelines, version control, and automated testing for data workloads using Azure DevOps.",
    path: "/microsoft/devops",
    image: "/og-image.png",
    keywords: [
      "Azure DevOps for data",
      "DataOps",
      "CI/CD for data",
      "data version control",
      "automated data testing",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  microsoftAIFoundry: {
    title: "Azure AI Foundry Development & RAG Implementation",
    description:
      "Build production AI with Azure AI Foundry. RAG implementation, AI agents, enterprise architecture. From POC to production.",
    path: "/microsoft/ai-foundry",
    image: "/og-image.png",
    keywords: [
      "Azure AI Foundry",
      "RAG implementation",
      "Azure OpenAI development",
      "AI agents",
      "production AI",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  microsoftFabric: {
    // No brand suffix: the root layout's title template appends it.
    title: "Microsoft Fabric Implementation & Consulting",
    description:
      "Unify your data with Microsoft Fabric. Groot Analytics delivers Lakehouse architecture, Purview governance, and production-ready pipelines. 20+ implementations.",
    path: "/microsoft/fabric",
    image: "/og-image.png",
    keywords: [
      "Microsoft Fabric implementation",
      "Fabric Lakehouse",
      "OneLake",
      "medallion architecture",
      "Microsoft Purview",
      "Fabric consulting",
    ],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  solutions: {
    title: "Microsoft Data and AI Solutions",
    description:
      "Implement Microsoft Fabric, Power BI, Copilot, and Azure solutions with enterprise-grade architecture and delivery support.",
    path: "/solutions",
    image: "/og-image.png",
    keywords: ["microsoft fabric consulting", "power bi consulting"],
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  technologies: {
    title: "Technologies We Work With",
    description:
      "Discover the cloud, analytics, and AI technologies we use to build scalable data platforms and decision systems.",
    path: "/technologies",
    image: "/og-image.png",
    keywords: ["analytics technologies", "cloud data platforms"],
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
  },
  platform: {
    title: "Decision Intelligence Platform | Groot Analytics",
    description:
      "Explore the Groot Analytics decision intelligence platform for faster insight delivery and enterprise-grade analytics outcomes.",
    path: "/platform",
    image: "/og-image.png",
    keywords: ["decision intelligence platform", "analytics platform"],
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
  },
  privacy: {
    title: "Privacy Policy | Groot Analytics",
    description:
      "Review how Groot Analytics collects, uses, and protects data across our website and services.",
    path: "/privacy",
    image: "/og-image.png",
    keywords: ["privacy policy", "data privacy"],
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
  },
  terms: {
    title: "Terms of Service | Groot Analytics",
    description:
      "Read the terms and conditions governing your use of Groot Analytics website and services.",
    path: "/terms",
    image: "/og-image.png",
    keywords: ["terms of service", "website terms"],
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
  },
  // One entry per industry page, generated from the industries data file
  // (keys: "industry:<slug>"). Gives each page a canonical URL and adds it
  // to the sitemap.
  ...Object.fromEntries(
    INDUSTRIES.map((industry) => [
      `industry:${industry.slug}`,
      {
        // No brand suffix: the root layout's title template appends it.
        title: industry.meta.title,
        description: industry.meta.description,
        path: `/industries/${industry.slug}`,
        image: "/og-image.png",
        keywords: [
          `${industry.name.toLowerCase()} analytics`,
          "microsoft fabric",
          "power bi",
        ],
        indexable: true,
        priority: 0.7,
        changeFrequency: "monthly",
      },
    ])
  ),
};

export const getIndexableRoutes = () =>
  Object.values(ROUTE_METADATA)
    .filter((route) => route.indexable)
    .map(({ path, priority, changeFrequency }) => ({
      path,
      priority,
      changeFrequency,
    }));

/**
 * Get route by path
 * @param {string} path - Route path
 * @returns {object|null} Route metadata or null
 */
export const getRouteMetadata = (path) => {
  return (
    Object.values(ROUTE_METADATA).find((route) => route.path === path) || null
  );
};

/**
 * Check if route should be indexed
 * @param {string} path - Route path
 * @returns {boolean}
 */
export const isIndexable = (path) => {
  return getIndexableRoutes().some((route) => route.path === path);
};
