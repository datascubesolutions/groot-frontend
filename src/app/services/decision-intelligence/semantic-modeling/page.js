// @ts-nocheck
"use client";

import NextStepsSection from "@/app/services/define-your-roadmap/maturity-assessment/components/NextStepsSection";
import {
  ServiceCaseStudies,
  ServiceDeliverables,
  ServiceFAQ,
  ServiceHero,
  ServiceProblem,
  ServiceProcess,
} from "@/components/services/ServiceSections";
import {
  MeasureDefinitionVisual,
  StarSchemaVisual,
} from "@/components/services/ServiceVisuals";
import {
  BoxSelect,
  FileText,
  Gauge,
  Network,
  Scale,
  Users,
} from "lucide-react";

const CONTACT = "/contact?service=semantic-model";

export default function SemanticModeling() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background pt-20 selection:bg-forest/30">
      <ServiceHero
        eyebrow="Decision Intelligence • Semantic Modeling"
        title={
          <>
            Power BI <br /> Semantic <br /> Modeling
          </>
        }
        description="The foundation underneath your dashboards. Consistent DAX measures, proper star schema, row-level security, Direct Lake performance. Every report gives the same answer."
        cta={{ label: "Schedule a Conversation", href: CONTACT }}
        visual={<StarSchemaVisual />}
        watermarks={["MODEL", "TRUST"]}
      />

      <ServiceProblem
        title="Why semantic models matter"
        intro="Without a centralized model, everyone builds their own truth."
        cards={[
          {
            icon: Scale,
            title: "Sales $10.2M, Finance $9.8M",
            desc: "Both are 'correct'. Sales includes pending orders. Finance excludes returns. One uses order date, the other invoice date. Neither is wrong — but which goes in the deck?",
          },
          {
            icon: Users,
            title: "Every Analyst Builds Their Own",
            desc: "15 reports, 15 connections to the warehouse. Each analyst figured out their own schema. When data model changes, 15 reports break.",
          },
          {
            icon: FileText,
            title: '"Revenue" Means 12 Things',
            desc: "No canonical definition. Gross revenue, net revenue, recognized revenue, booked revenue... each report picks one and labels it 'Revenue'.",
          },
        ]}
      />

      <ServiceDeliverables
        items={[
          {
            icon: Network,
            title: "Certified Power BI Semantic Model",
            desc: "A semantic model designed for your business: Star schema, correct relationships, hierarchies, and DAX measures. Certified in Power BI Service as the official source.",
          },
          {
            icon: FileText,
            title: "Business Definitions Documentation",
            desc: "Data dictionary documenting every measure. What's the source system? What transformations? Accessible in Power BI and standalone documents.",
          },
          {
            icon: BoxSelect,
            title: "Row-Level Security (RLS)",
            desc: "Security built into the model: Sales reps see their accounts, Regional managers see their region, Executives see everything. One model, secure for all.",
          },
          {
            icon: Gauge,
            title: "Performance Optimization",
            desc: "Model designed for fast queries: Direct Lake mode on Fabric, proper aggregations for large fact tables, and highly optimized DAX.",
          },
        ]}
      />

      <ServiceProcess
        summary="Discovery, schema design, build, and certification —"
        summaryHighlight="8–10 weeks to a certified model."
        steps={[
          {
            week: "Week 1-3",
            title: "Discovery & Definition",
            desc: "Interview stakeholders. Understand metric definitions. Identify conflicts. Align on 'official' definitions.",
          },
          {
            week: "Week 3-4",
            title: "Schema Design",
            desc: "Design schema: fact tables, dimensions, relationships, measure logic. Review data model diagrams.",
          },
          {
            week: "Week 5-8",
            title: "Build & Implement",
            desc: "Build in Power BI Desktop or Tabular Editor. Implement RLS, DAX measures, and formatting.",
          },
          {
            week: "Week 8-10",
            title: "Certify & Document",
            desc: "Deploy to Power BI Service. Validate against source. Configure certification and train your team.",
          },
        ]}
      />

      <ServiceCaseStudies
        studies={[
          {
            industry: "Financial Services",
            href: "/industries/financial-services",
            title:
              "Scalable financial reporting for 200+ clients using parameterized semantic model",
            situation:
              "A financial services provider managed accounting for over 200 businesses using QuickBooks. They couldn't give clients direct QBO access, build 200 reports, or share one report.",
            solution: [
              "Centralized Data Layer via SQL Server",
              "Single Parameterized Semantic Model with RLS",
              "Self-Service Portal for secure client access",
            ],
            stats: [
              { value: "200+", label: "Clients Served" },
              { value: "0", label: "Manual effort per client" },
            ],
          },
        ]}
      />

      <ServiceFAQ
        description="Answers to common questions about semantic modeling and governance."
        faqs={[
          {
            q: "What's the difference between a semantic model and Lakehouse?",
            a: "Lakehouse stores your data. Semantic model adds business meaning: relationships, hierarchies, DAX measures, security. It sits between Lakehouse and reports.",
          },
          {
            q: "Import vs. DirectQuery vs. Direct Lake?",
            a: "Import: fastest, requires refresh. DirectQuery: always current, slower. Direct Lake (Fabric): best of both — current data with near-import performance.",
          },
          {
            q: "How do we maintain the model after you build it?",
            a: "We document everything and train your team. Adding DAX measures is straightforward. Structural changes need more care — we provide guidelines and support.",
          },
        ]}
      />

      <NextStepsSection
        pillLabel="Decision Intelligence"
        headline="One version of the truth."
        subHeadline="Power BI Semantic Modeling"
        bodyText="The foundation underneath your dashboards. Consistent DAX measures, proper star schema, row-level security, Direct Lake performance. Every report gives the same answer."
        trustSignals={[
          {
            label: "Certified Semantic Model",
            desc: "Certified in Power BI Service as the official source.",
          },
          { label: "Row-Level Security", desc: "One model, secure for all." },
          {
            label: "Direct Lake Performance",
            desc: "Model designed for fast queries.",
          },
        ]}
        tagline="Every report gives the same answer."
        buttonLabel="Schedule a Call"
        buttonHref={CONTACT}
        mockup={<MeasureDefinitionVisual />}
      />
    </div>
  );
}
