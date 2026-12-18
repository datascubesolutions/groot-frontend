// @ts-nocheck
const FALLBACK_DEFAULTS = {
  department: "Data & Analytics",
  employmentType: "FULL_TIME",
  experienceLevel: "MID_LEVEL",
  isRemote: true,
  responsibilities: [],
};

/**
 * Shown on the careers page only when the job list can't be loaded. Ids match
 * the same roles in the admin panel, so applications stay linked to them.
 */
export const FALLBACK_JOBS = [
  {
    ...FALLBACK_DEFAULTS,
    id: "job_mxthfqqz_m5pdv11",
    title: "Azure Data Engineer",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "Building data pipelines and infrastructure on Azure and Microsoft Fabric. Data Factory, Lakehouse implementation, source system integrations. 3+ years Azure experience. Strong SQL and Python.",
    skills: ["Azure Data Factory", "Python", "PySpark", "SQL"],
  },
  {
    ...FALLBACK_DEFAULTS,
    id: "job_mxthfoxj_mv2uoiv",
    title: "Fabric Data Engineer",
    experience: "2+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "Microsoft Fabric implementations — Lakehouse, notebooks, pipelines, real-time analytics. 2+ years data engineering. Experience with Fabric, Databricks, or Spark environments.",
    skills: ["Microsoft Fabric", "OneLake", "Databricks", "Scala"],
  },
  {
    ...FALLBACK_DEFAULTS,
    id: "job_mxthfmkt_08bk8b0",
    title: "Analytics Engineer",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "The layer between raw data and business consumption. Gold layer datasets, transformation logic, data quality, semantic model design. 3+ years analytics engineering. Strong SQL.",
    skills: ["dbt", "Snowflake", "SQL Server", "Data Modeling"],
  },
  {
    ...FALLBACK_DEFAULTS,
    id: "job_mxthfal7_1tefkq3",
    title: "Power BI Developer",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "Semantic models, DAX, reports that executives actually use. 3+ years Power BI. Strong DAX and data modeling fundamentals. Experience building semantic models, not just reports.",
    skills: ["Power BI", "DAX", "Power Query", "Tabular Editor"],
  },
];
