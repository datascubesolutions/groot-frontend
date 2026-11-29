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
  DatasetCatalogVisual,
  GovernanceFlowVisual,
} from "@/components/services/ServiceVisuals";
import {
  AlertCircle,
  BookOpen,
  DatabaseZap,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

const CONTACT = "/contact?service=self-service";

export default function SelfServiceEnablement() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background pt-20 selection:bg-forest/30">
      <ServiceHero
        eyebrow="Decision Intelligence • Self-Service Enablement"
        title={
          <>
            Self-Service <br /> Enablement
          </>
        }
        description="Enable your teams to build their own reports — without creating chaos. Governed self-service with certified datasets, Fabric workspace guardrails, and training."
        cta={{ label: "Schedule a Consultation", href: CONTACT }}
        visual={<GovernanceFlowVisual />}
        watermarks={["ENABLE", "GOVERN"]}
      />

      <ServiceProblem
        title="The extremes of failure"
        intro="Without intentional governance, self-service BI creates more problems than it solves."
        cards={[
          {
            icon: ShieldCheck,
            title: "The Report Factory",
            desc: "Your BI team spends 80% of time fulfilling ad-hoc requests. 'Can you add this filter?' No bandwidth for deeper analysis. Everything goes in a queue.",
          },
          {
            icon: AlertCircle,
            title: "Self-Service Chaos",
            desc: "You enabled Power BI for everyone. Now you have 400 reports across 50 workspaces. Nobody knows which to trust. IT lost control.",
          },
          {
            icon: Users,
            title: "Skills without Guardrails",
            desc: "They learned to build reports, but not where to find certified data, or what approval process to follow. Better-looking chaos.",
          },
        ]}
      />

      <ServiceDeliverables
        items={[
          {
            icon: Settings,
            title: "Fabric Workspace Governance",
            desc: "Workspace structure with clear rules: Production workspaces (certified only), Development workspaces, and Sandbox workspaces (learning).",
          },
          {
            icon: DatabaseZap,
            title: "Certified Dataset Foundation",
            desc: "Certified Power BI semantic models that business users connect to. Clear, documented, trusted data sources.",
          },
          {
            icon: ShieldCheck,
            title: "Governance Documentation",
            desc: "Clear policies: naming conventions, workspace rules, certification criteria, and escalation paths.",
          },
          {
            icon: BookOpen,
            title: "Self-Service Training Program",
            desc: "Training tailored to your environment: Where to find certified data, how to build on them, and approval workflows.",
          },
        ]}
      />

      <ServiceProcess
        summary="Assessment, governance design, implementation, and rollout —"
        summaryHighlight="8–12 weeks to rollout."
        steps={[
          {
            week: "Week 1-2",
            title: "State Assessment",
            desc: "Audit existing Power BI content. Identify chaos. Understand user segments and skill levels.",
          },
          {
            week: "Week 3-4",
            title: "Governance Design",
            desc: "Design workspace structure, certification criteria, and policies. Balance control with enablement.",
          },
          {
            week: "Week 5-8",
            title: "Foundation Implementation",
            desc: "Implement workspace structure in Fabric. Configure certified datasets and deployment pipelines.",
          },
          {
            week: "Week 8-12",
            title: "Training & Rollout",
            desc: "Deliver training by user segment. Support initial attempts. Refine based on feedback.",
          },
        ]}
      />

      <ServiceCaseStudies
        studies={[
          {
            industry: "Technology & SaaS",
            href: "/industries/technology-saas",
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
              { value: "15%", label: "Billable Utilization Increase" },
              { value: "98%", label: "Timesheet Compliance" },
            ],
          },
        ]}
      />

      <ServiceFAQ
        description="Answers to common questions about governed self-service enablement."
        faqs={[
          {
            q: "How do we prevent self-service from creating chaos?",
            a: "Workspace governance. Users can explore in designated workspaces. Production requires approval. Certified datasets ensure consistency.",
          },
          {
            q: "What training is included?",
            a: "Tailored to your environment. Not generic Power BI training — specific to your certified datasets, workspaces, and processes.",
          },
          {
            q: "What if users need data that's not in certified datasets?",
            a: "Clear escalation path. Request goes to data team. If valid, we add to the certified model. Users don't create shadow datasets.",
          },
        ]}
      />

      <NextStepsSection
        pillLabel="Decision Intelligence"
        headline="Enable self-service without losing control."
        subHeadline="Self-Service Enablement"
        bodyText="Enable your teams to build their own reports — without creating chaos. Governed self-service with certified datasets, Fabric workspace guardrails, and training."
        trustSignals={[
          {
            label: "Certified Datasets",
            desc: "Clear, documented, trusted data sources.",
          },
          {
            label: "Workspace Governance",
            desc: "Workspace structure with clear rules.",
          },
          {
            label: "Tailored Training",
            desc: "Training tailored to your environment.",
          },
        ]}
        tagline="Governed self-service with certified datasets."
        buttonLabel="Schedule a Call"
        buttonHref={CONTACT}
        mockup={<DatasetCatalogVisual />}
      />
    </div>
  );
}
