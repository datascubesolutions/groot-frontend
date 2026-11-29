// Technology logos used on the Microsoft pages (files live in /public/svg).
// `wordmark: true` means the image already contains the name, so no label is shown.
export const LOGOS = {
  microsoft: {
    name: "Microsoft",
    src: "/svg/microsoft-wordmark.svg",
    wordmark: true,
  },
  fabric: { name: "Microsoft Fabric", src: "/svg/fabric_48_color.svg" },
  "power-bi": { name: "Power BI", src: "/svg/power-bi-icon.svg" },
  purview: {
    name: "Microsoft Purview",
    src: "/svg/microsoft-purview-seeklogo.svg",
  },
  copilot: { name: "Microsoft Copilot", src: "/svg/copilot-icon.svg" },
  azure: { name: "Microsoft Azure", src: "/svg/azure-2.svg" },
  "ai-foundry": { name: "Azure AI Foundry", src: "/svg/azureai-color.svg" },
  databricks: {
    name: "Azure Databricks",
    src: "/svg/10787-icon-service-Azure-Databricks.svg",
  },
  snowflake: { name: "Snowflake", src: "/svg/snowflake.png", wordmark: true },
  devops: { name: "Azure DevOps", src: "/svg/azure-devops.svg" },
  "data-factory": { name: "Data Factory", src: "/data-factories.svg" },
  // The supplied GitHub mark is the white (for dark backgrounds) version; `invert` makes it black on light pills.
  github: { name: "GitHub", src: "/github-light.svg", invert: true },
  sap: { name: "SAP", src: "/sap-com-brandmark.svg", wordmark: true },
  salesforce: { name: "Salesforce", src: "/salesforce-com-logo.svg" },
  netsuite: { name: "NetSuite", src: "/netsuite.svg" },
};

/** The stack shown under each page's hero (the page's own product first). */
export const PAGE_STACK = {
  fabric: [
    "fabric",
    "data-factory",
    "power-bi",
    "purview",
    "sap",
    "salesforce",
    "snowflake",
  ],
  "power-bi": ["power-bi", "fabric", "purview", "azure", "copilot", "sap"],
  purview: [
    "purview",
    "fabric",
    "power-bi",
    "azure",
    "databricks",
    "salesforce",
  ],
  azure: [
    "azure",
    "data-factory",
    "fabric",
    "databricks",
    "ai-foundry",
    "power-bi",
  ],
  copilot: ["copilot", "ai-foundry", "purview", "power-bi", "fabric"],
  "ai-foundry": ["ai-foundry", "azure", "copilot", "fabric", "databricks"],
  devops: [
    "devops",
    "github",
    "data-factory",
    "databricks",
    "fabric",
    "power-bi",
  ],
};
