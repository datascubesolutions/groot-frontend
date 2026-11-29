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
  ExecMobileVisual,
  ExecDashboardVisual,
} from "@/components/services/ServiceVisuals";
import {
  AlertCircle,
  BarChart3,
  ChevronRight,
  Clock,
  FileDown,
  Phone,
  RefreshCw,
} from "lucide-react";

const CONTACT = "/contact?service=executive-analytics";

export default function ExecutiveAnalytics() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background pt-20 selection:bg-forest/30">
      <ServiceHero
        eyebrow="Decision Intelligence • Executive Analytics"
        title={
          <>
            Executive <br /> Analytics & <br /> Board Reporting
          </>
        }
        description="Power BI dashboards designed for executive decision-making. Performance at a glance. Drill-through when needed. Built for board meetings and mobile."
        cta={{ label: "Schedule a Conversation", href: CONTACT }}
        visual={<ExecDashboardVisual />}
        watermarks={["INSIGHT", "DECIDE"]}
      />

      <ServiceProblem
        title="Why executive Power BI fails"
        cards={[
          {
            icon: BarChart3,
            title: "The 47-Metric Dashboard",
            desc: "The Power BI report shows every metric the team could think of. Scroll, scroll, scroll. The CEO wants three numbers: revenue, margin, cash. Every meeting starts with 'can you filter to just my region?'",
          },
          {
            icon: Clock,
            title: "Stale Board Deck",
            desc: "The board deck gets built on the 5th using data from the 3rd. By the meeting on the 15th, numbers are two weeks old. Decisions made on dated information.",
          },
          {
            icon: AlertCircle,
            title: '"Why Is This Different?"',
            desc: "Revenue in the dashboard doesn't match the quarterly board deck. Someone investigates. Different handling of a large contract. Nobody's wrong, but nobody trusts the semantic model.",
          },
        ]}
      />

      <ServiceDeliverables
        items={[
          {
            icon: Phone,
            title: "Executive Power BI Suite",
            desc: "Dashboards for executive consumption: Overall performance, Financial summary, Operational KPIs, and Trend analysis. Designed mobile-first for executives.",
          },
          {
            icon: ChevronRight,
            title: "Drill-Through Capability",
            desc: "Click any number to understand drivers. Revenue down? Click to see by region. Region looks odd? Click to see by customer. Without leaving Power BI.",
          },
          {
            icon: RefreshCw,
            title: "Automated Daily Refresh",
            desc: "Data refreshes daily from Fabric Lakehouse. Executives see current numbers, not last month's close.",
          },
          {
            icon: FileDown,
            title: "Board Export Package",
            desc: "One-click PowerPoint export with consistent formatting. Board deck is always current because it pulls from the same semantic model.",
          },
        ]}
      />

      <ServiceProcess
        summary="Discovery, design, build, and adoption —"
        summaryHighlight="8–10 weeks to rollout."
        steps={[
          {
            week: "Week 1-2",
            title: "Decision Discovery",
            desc: "Interview executives to understand decision needs. What questions do they ask most? What numbers drive decisions?",
          },
          {
            week: "Week 3-4",
            title: "Design & Mockup",
            desc: "Design layouts, define metrics, confirm data sources. Executives review mockups before we build.",
          },
          {
            week: "Week 5-8",
            title: "Build & Integrate",
            desc: "Develop in Power BI Desktop on top of semantic model. Implement drill-through, RLS, and mobile optimization.",
          },
          {
            week: "Week 8-10",
            title: "Refinement & Adoption",
            desc: "Deploy, gather feedback, refine. Plan for 2-3 rounds of iteration to ensure perfect fit.",
          },
        ]}
      />

      <ServiceCaseStudies
        studies={[
          {
            industry: "Construction & Fleet",
            href: "/industries/construction-fleet",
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
          {
            industry: "Private Equity & M&A",
            href: "/industries/private-equity-ma",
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
        ]}
      />

      <ServiceFAQ
        description="Common questions about executive analytics, answered straight."
        faqs={[
          {
            q: "What metrics should be on an executive dashboard?",
            a: "We work with executives to identify the 5-10 metrics that actually drive decisions. Less is more. Everything else is one drill-through click away.",
          },
          {
            q: "Can different executives see different data?",
            a: "Yes. Row-level security controls what each user sees. Regional GMs see their region. Board members see everything.",
          },
          {
            q: "What if we don't have a semantic model yet?",
            a: "We can build executive dashboards and semantic model in parallel (8-12 weeks instead of 6-10).",
          },
        ]}
      />

      <NextStepsSection
        pillLabel="Decision Intelligence"
        headline="Power BI reports that executives actually use."
        subHeadline="Executive Analytics & Board Reporting"
        bodyText="Power BI dashboards designed for executive decision-making. Performance at a glance. Drill-through when needed. Built for board meetings and mobile."
        trustSignals={[
          {
            label: "Drill-Through Capability",
            desc: "Click any number to understand drivers.",
          },
          {
            label: "Automated Daily Refresh",
            desc: "Current numbers, not last month's close.",
          },
          {
            label: "Board Export Package",
            desc: "One-click PowerPoint export.",
          },
        ]}
        tagline="Performance at a glance. Drill-through when needed."
        buttonLabel="Schedule a Conversation"
        buttonHref={CONTACT}
        mockup={<ExecMobileVisual />}
      />
    </div>
  );
}
