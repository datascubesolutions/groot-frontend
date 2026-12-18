// @ts-nocheck
"use client";

import {
  domAnimation,
  LazyMotion,
  m,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  FileSearch,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { CapsulePattern } from "@/components/graphics/CapsulePattern";
import { ProcessStepVisual } from "@/components/graphics/ProcessStepVisuals";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { HOME_STEP_KEYS, mergeCmsItems } from "@/lib/homepageCms";
import { useRef } from "react";

// Step accents are stored as CSS variable names so alpha can be applied
// (appending hex alpha to an hsl() string produces invalid CSS).
const withAlpha = (cssVar, alpha) => `hsl(var(${cssVar}) / ${alpha})`;
const accent = (cssVar) => `hsl(var(${cssVar}))`;

// Overdamped spring: smooths wheel steps without overshooting or lagging,
// so scrolling back up plays everything back cleanly.
const SCROLL_SPRING = { stiffness: 120, damping: 30, mass: 0.4 };

const defaultSteps = [
  {
    key: HOME_STEP_KEYS[0],
    id: "01",
    title: "Discover & Assess",
    subtitle: "Weeks 1–2",
    icon: FileSearch,
    tagline: "We learn your world first.",
    activities: [
      "Deep dive into your systems & data landscape",
      "Map sources, flows, and ownership",
      "Define clear success metrics & roadmap",
    ],
    colorVar: "--forest",
  },
  {
    key: HOME_STEP_KEYS[1],
    id: "02",
    title: "Build Foundation",
    subtitle: "Weeks 3–6",
    icon: Layers,
    tagline: "Governed from day one.",
    activities: [
      "Deploy Microsoft Fabric & Purview",
      "Establish your governance & security framework",
      "Stand up first production pipelines",
    ],
    colorVar: "--primary-text",
  },
  {
    key: HOME_STEP_KEYS[2],
    id: "03",
    title: "Enable & Scale",
    subtitle: "Weeks 7–12",
    icon: TrendingUp,
    tagline: "Insight that drives decisions.",
    activities: [
      "Power BI dashboards your leadership trusts",
      "Azure AI Foundry & Copilot integration",
      "Hands-on user training & enablement",
    ],
    colorVar: "--teal-deep",
  },
  {
    key: HOME_STEP_KEYS[3],
    id: "04",
    title: "Protect Your Investment",
    subtitle: "Ongoing",
    icon: ShieldCheck,
    tagline: "Built to last.",
    activities: [
      "Continuous monitoring & optimization",
      "Data quality & lineage tracking",
      "Expansion into new use cases",
    ],
    colorVar: "--leaf-deep",
  },
];

const cleanActivities = (value) =>
  Array.isArray(value)
    ? value.map((a) => String(a).trim()).filter(Boolean)
    : [];

export const ProcessTimelineSection = ({ content }) => {
  const timelineRef = useRef(null);
  // Follows the CMS order; icon and colour travel with each step, and any
  // field left blank in the CMS falls back to the built-in copy.
  const steps = mergeCmsItems(defaultSteps, content?.steps, (step, item) => {
    const activities = cleanActivities(item.activities);
    return {
      ...step,
      id: item.num || step.id,
      title: item.title || step.title,
      tagline: item.description || step.tagline,
      subtitle: item.subtitle?.trim() || step.subtitle,
      activities: activities.length ? activities : step.activities,
    };
  });

  // The rail fills as the timeline passes 75% of the viewport height, so its
  // tip stays roughly level with the step being read.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 75%"],
  });
  const railProgress = useSpring(scrollYProgress, {
    ...SCROLL_SPRING,
    restDelta: 0.0005,
  });

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        aria-labelledby="how-we-work-heading"
        className="relative overflow-hidden rounded-[2.5rem] bg-mint-light/50 py-14 md:rounded-[4rem] md:py-20"
      >
        <CapsulePattern className="-left-16 top-10 hidden w-64 text-forest/[0.07] xl:block 2xl:w-96" />
        <CapsulePattern className="-right-16 bottom-10 hidden w-64 rotate-180 text-forest/[0.07] xl:block 2xl:w-96" />
        <div className="container-padding container relative z-10 mx-auto">
          {/* Header */}
          <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
            <m.h2
              id="how-we-work-heading"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="home-heading mb-4 md:mb-5"
            >
              How we{" "}
              <span className="bg-gradient-to-r from-forest to-primary-text bg-clip-text text-transparent">
                work
              </span>
            </m.h2>
            <m.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mx-auto home-lead max-w-2xl text-balance"
            >
              Whether you&apos;re starting from zero or getting ready for AI, we
              follow the same proven path — from first assessment to lasting
              value.
            </m.p>
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative mx-auto max-w-5xl">
            {/* Rail: muted track + scroll-driven fill. Left on mobile, centred on desktop. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-5 top-6 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-forest/15 lg:left-1/2"
            >
              <m.div
                className="absolute inset-0 origin-top rounded-full"
                style={{
                  scaleY: railProgress,
                  background:
                    "linear-gradient(to bottom, hsl(var(--forest)), hsl(var(--primary-text)), hsl(var(--teal-deep)), hsl(var(--leaf-deep)))",
                }}
              />
            </div>

            <ol className="relative space-y-8 md:space-y-10">
              {steps.map((step, index) => (
                <StepCard key={step.key} step={step} index={index} />
              ))}
            </ol>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
};

const StepCard = ({ step, index }) => {
  const isLeft = index % 2 === 0;
  const cardRef = useRef(null);
  // Not framer's useReducedMotion: it differs between server and first client
  // render, which left these cards stuck at the server's opacity: 0.
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Scroll-linked reveal: the card fades/slides in as its top travels from
  // the bottom of the viewport to ~85% height (early enough that the last
  // step is never left half-faded at the foot of the screen), and plays back in reverse
  // when scrolling up, staying in step with the rail.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 100%", "start 85%"],
  });
  const progress = useSpring(scrollYProgress, SCROLL_SPRING);
  const opacity = useTransform(progress, [0, 1], [0, 1]);
  const y = useTransform(progress, [0, 1], [40, 0]);
  // The node lights up once the card is mostly revealed.
  const dotScale = useTransform(progress, [0.5, 1], [0, 1]);

  return (
    <li
      ref={cardRef}
      className="relative grid grid-cols-1 items-center pl-12 lg:grid-cols-[1fr_6rem_1fr] lg:pl-0"
    >
      {/* Node on the rail */}
      <span
        aria-hidden="true"
        className="absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-background lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
        style={{ borderColor: withAlpha(step.colorVar, 0.35) }}
      >
        <m.span
          className="h-3.5 w-3.5 rounded-full"
          style={{
            background: accent(step.colorVar),
            scale: reduceMotion ? 1 : dotScale,
          }}
        />
      </span>

      {/* Timing label and illustration on the opposite side of the rail
          (desktop). The label stays next to the rail, level with the node. */}
      <m.div
        aria-hidden="true"
        style={{ opacity: reduceMotion ? 1 : opacity }}
        className={`row-start-1 hidden w-full items-center justify-between gap-6 lg:flex lg:max-w-md ${
          isLeft
            ? "col-start-3 justify-self-start"
            : "col-start-1 flex-row-reverse justify-self-end"
        }`}
      >
        <p
          className="shrink-0 text-[1.625rem] font-semibold tracking-[-0.02em]"
          style={{ color: accent(step.colorVar) }}
        >
          {step.subtitle}
        </p>
        <div className="w-60 min-w-0 rounded-3xl border border-white bg-white/60 p-4">
          <ProcessStepVisual stepKey={step.key} className="h-auto w-full" />
        </div>
      </m.div>

      <m.div
        style={reduceMotion ? { opacity: 1, y: 0 } : { opacity, y }}
        className={`row-start-1 w-full lg:max-w-md ${
          isLeft
            ? "lg:col-start-1 lg:justify-self-end"
            : "lg:col-start-3 lg:justify-self-start"
        }`}
      >
        <article className="group relative rounded-3xl border border-border bg-card p-6 shadow-lg shadow-charcoal/5 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at center, ${withAlpha(step.colorVar, 0.08)}, transparent 70%)`,
            }}
          />

          <div className="relative z-10 flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:gap-5">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
              style={{
                background: accent(step.colorVar),
              }}
            >
              <step.icon aria-hidden="true" className="h-6 w-6 text-white" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  className="text-3xl font-semibold tabular-nums tracking-[-0.02em]"
                  style={{ color: accent(step.colorVar) }}
                >
                  {step.id}
                </span>
                {/* Desktop shows the timing beside the rail instead. */}
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-forest lg:sr-only">
                  {step.subtitle}
                </span>
              </div>
              <h3 className="mb-1.5 text-xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-2xl">
                {step.title}
              </h3>
              <p className="mb-4 text-[15px] text-foreground/70">
                {step.tagline}
              </p>
              <ul className="space-y-2">
                {step.activities.map((activity, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[15px] leading-relaxed text-foreground/85"
                  >
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-3.5 w-3.5 shrink-0"
                      style={{ color: accent(step.colorVar) }}
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </m.div>
    </li>
  );
};
