// Shared by the contact page form and the Microsoft pages' inline form.
// Maps the ?service= value used by CTA links across the site to the form's
// "Service of Interest" option and a starter message, so a visitor who clicked
// e.g. "Get Your Data Readiness Assessment" doesn't land on a generic form.
export const SERVICE_PRESETS = {
  "fabric-assessment": [
    "Data Engineering",
    "a Microsoft Fabric readiness assessment",
  ],
  fabric: ["Data Engineering", "a Microsoft Fabric implementation"],
  "purview-assessment": [
    "Data Engineering",
    "a Microsoft Purview governance assessment",
  ],
  "powerbi-assessment": ["Data Engineering", "a Power BI dashboard assessment"],
  "azure-assessment": [
    "Cloud Infrastructure",
    "an Azure infrastructure assessment",
  ],
  "devops-assessment": ["Data Engineering", "a DataOps maturity assessment"],
  "copilot-assessment": [
    "AI & Machine Learning",
    "a Microsoft Copilot readiness assessment",
  ],
  "ai-foundry": ["AI & Machine Learning", "an Azure AI Foundry project"],
  ai: ["AI & Machine Learning", "production-grade AI"],
  "data-strategy": ["Strategy & Advisory", "an enterprise data strategy"],
  "maturity-assessment": ["Strategy & Advisory", "a data maturity assessment"],
  "stack-evaluation": ["Strategy & Advisory", "a data stack evaluation"],
  roadmap: ["Strategy & Advisory", "defining our data roadmap"],
  "decision-intelligence": ["Strategy & Advisory", "decision intelligence"],
  "executive-analytics": ["Strategy & Advisory", "executive analytics"],
  "self-service": ["Strategy & Advisory", "self-service analytics enablement"],
  "semantic-model": ["Data Engineering", "semantic modeling"],
  foundation: ["Data Engineering", "building our data foundation"],
  integration: ["Data Engineering", "data integration"],
  modernization: ["Data Engineering", "data modernization"],
  scale: ["Other", "scaling our data team"],
};
