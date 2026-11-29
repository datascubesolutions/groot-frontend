"use client";

import CaseStudyBento from "@/components/sections/CaseStudyBento";

export default function CaseStudySection() {
  return (
    <CaseStudyBento
      title={
        <>
          How we helped a PE portfolio
          <br className="hidden md:block" /> company find their gaps.
        </>
      }
      industry={{
        label: "Technology & SaaS",
        href: "/industries/technology-saas",
      }}
      situation={{
        text: 'A PE-backed software company had invested in Azure Analysis Services (AAS) for enterprise data modeling. Leadership believed they were "data mature." But refresh failures were increasing, autoscaling wasn\'t working, and the BI team was frustrated with the complexity of managing AAS alongside Power BI.',
      }}
      findings={{
        title: "What We Found",
        items: [
          {
            label: "Technology",
            text: "AAS models well-designed, but platform reaching limits. No autoscaling.",
          },
          {
            label: "Analytics",
            text: "Disconnected from modern Power BI Premium features like dataflows.",
          },
          {
            label: "Governance",
            text: "No Purview. No lineage. Sensitive data without classification.",
          },
          {
            label: "Organization",
            text: "One senior developer maintained everything. Knowledge trapped.",
          },
        ],
      }}
      solution={{
        title: "The Recommendation",
        text: "Migrate from Azure Analysis Services to Microsoft Fabric. The assessment revealed that 80% of their pain points would be solved by the migration: autoscaling, simplified scheduling, native Power BI integration, and Fabric's built-in governance features.",
      }}
      outcome={{
        stats: [
          { value: "3x", label: "Faster Refresh" },
          { value: "8w", label: "To Migrate" },
        ],
        text: "Assessment led to migration engagement. BI team now self-sufficient without dependency on the legacy AAS admin.",
      }}
    />
  );
}
