"use client";

import CaseStudyBento from "@/components/sections/CaseStudyBento";

export default function CaseStudySection() {
  return (
    <CaseStudyBento
      title={
        <>
          How we built a data strategy for a<br className="hidden md:block" />{" "}
          multi-company construction group.
        </>
      }
      industry={{
        label: "Construction & Fleet",
        href: "/industries/construction-fleet",
      }}
      situation={{
        text: "A PE-backed fire protection contractor had grown through acquisition. Five regional business units, each with their own ERP, different job costing practices, and no consolidated financial view.",
        callout:
          "The CFO needed unified reporting for board meetings — but couldn't get consistent numbers from any two business units.",
      }}
      findings={{
        title: "What We Built",
        items: [
          {
            label: "Current State",
            text: '7 source systems, 14 definitions of "revenue," zero shared data infrastructure.',
          },
          {
            label: "Target State",
            text: "Microsoft Fabric with OneLake. Lakehouse for consolidated data. Power BI semantic model.",
          },
          {
            label: "Business Case",
            text: "$340K annual savings from eliminated reconciliation. 18-month payback period.",
          },
          {
            label: "Alignment",
            text: "Executive team fully onboarded with a phased implementation roadmap.",
          },
        ],
      }}
      solution={{
        title: "The Solution",
        text: "A comprehensive enterprise data strategy that unified disparate ERPs into a single source of truth on Microsoft Fabric — with financial justification, architectural blueprint, and phased execution plan.",
        tags: ["Microsoft Fabric", "OneLake", "Power BI", "Phased Delivery"],
      }}
      outcome={{
        stats: [
          { value: "2h", label: "Board Deck Generation" },
          { value: "16w", label: "To Phase 1 Value" },
        ],
        text: "Board reporting time reduced from 2 weeks to 2 hours. A clear path to enterprise-wide data maturity.",
      }}
    />
  );
}
