// @ts-nocheck
"use client";

/*
 * /services/ai-that-ships — built in the same design family as the other
 * service pages (e.g. /services/define-your-roadmap/maturity-assessment):
 * mint split hero with a framed photo and labelled callouts, black uppercase
 * display type, hard-bordered cards with offset shadows, a joined deliverables
 * grid, a framed process panel and a case-study board. Copy comes from
 * SERVICE_HUBS["ai-that-ships"] (src/lib/services/hubs.js).
 */

import { RichLead } from "@/components/shared/RichLead";
import {
  ArrowRightIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  CircleStackIcon,
  DocumentTextIcon,
  FingerPrintIcon,
  LockClosedIcon,
  RocketLaunchIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/solid";
import { m as motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  BulbAnim,
  DatabaseFlowAnim,
  DocSearchAnim,
  HallucinationAnim,
  LockAnim,
  RocketAnim,
  ServerAnim,
  ShieldAlertAnim,
  ShieldCheckAnim,
  UnpluggedAnim,
} from "./AnimatedIcons";

const MINT = "#e6f0eb";
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};
const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-60px" },
  variants: fadeIn,
};
const DIAGONAL = {
  backgroundImage:
    "repeating-linear-gradient(45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px), repeating-linear-gradient(-45deg, #A8D5BA 0, #A8D5BA 1px, transparent 1px, transparent 80px)",
};
const CONTAINER =
  "container relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6";
const H2 =
  "text-[2.1rem] font-black uppercase leading-[0.92] tracking-tighter text-[#1b2b36] sm:text-[2.75rem] lg:text-[3.5rem]";
const KICKER =
  "mb-5 flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-emerald-700 sm:text-sm";
const BTN =
  "inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap bg-[#1b2b36] px-7 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#1b2b36]/90 sm:px-8 sm:text-[13px]";

/** Square icon block in the service-page style (hard border + offset shadow). */
function IconBlock({
  icon: Icon,
  bg = "bg-emerald-500",
  text = "text-white",
  size = "h-14 w-14",
}) {
  return (
    <span
      className={`flex ${size} shrink-0 items-center justify-center border-[3px] border-[#1b2b36] ${bg} ${text} shadow-[4px_4px_0_0_#1b2b36]`}
    >
      <Icon className={size === "h-12 w-12" ? "h-7 w-7" : "h-8 w-8"} />
    </span>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────────── */

function Hero({ hub }) {
  const proof = hub.caseStudy?.stats?.slice(0, 3) ?? [];
  return (
    <section className="relative flex w-full flex-col border-y border-[#1b2b36] lg:min-h-[calc(var(--fit-vh)-80px)]">
      <div className="relative flex w-full flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Left: copy */}
        <div
          className="relative z-10 flex w-full flex-col justify-center overflow-hidden lg:w-1/2"
          style={{ background: MINT }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={DIAGONAL}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 top-10 select-none whitespace-nowrap text-[10rem] font-black uppercase leading-none text-[#1b2b36] opacity-[0.04] lg:text-[14rem]"
          >
            BUILD
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-0 select-none whitespace-nowrap text-[10rem] font-black uppercase leading-none text-[#1b2b36] opacity-[0.04] lg:text-[14rem]"
          >
            SHIP
          </span>

          <div className="relative z-10 mx-auto w-full max-w-[850px] px-5 py-12 sm:px-6 lg:ml-auto lg:mr-0 lg:py-12 lg:pl-10 lg:pr-10 xl:pl-16 lg-short:py-8">
            <nav aria-label="Breadcrumb" className="mb-4 lg-short:mb-2">
              <ol className="flex flex-wrap items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-[#1b2b36]/80">
                <li>
                  <Link
                    href="/"
                    className="block py-2 leading-none hover:text-[#1b2b36]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="leading-none">
                  /
                </li>
                <li>
                  <Link
                    href="/services"
                    className="block py-2 leading-none hover:text-[#1b2b36]"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true" className="leading-none">
                  /
                </li>
                <li
                  aria-current="page"
                  className="py-2 leading-none text-[#1b2b36]"
                >
                  {hub.name}
                </li>
              </ol>
            </nav>

            <p className="mb-8 flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#1b2b36] sm:text-sm lg:text-[15px] lg-short:mb-5">
              <span className="h-3 w-3 bg-[#A8D5BA] ring-1 ring-[#1b2b36]/20" />
              PRODUCTION AI • NOT DEMOS • REAL OUTCOMES.
            </p>

            <h1 className="mb-6 text-[2.4rem] font-black uppercase leading-[0.95] tracking-tight text-[#1b2b36] sm:text-[3.25rem] lg:text-[4rem] xl:text-[4.4rem] lg-short:text-[3.2rem]">
              AI That
              <br />
              Actually
              <br />
              Ships<span className="text-emerald-600">.</span>
            </h1>

            <p className="mb-8 max-w-[640px] text-base leading-relaxed text-[#1b2b36] sm:text-lg lg:text-2xl xl:text-[1.6rem] xl:leading-[1.55] lg-short:text-xl">
              <RichLead emphasis="first" strongClass="font-bold text-[#1b2b36]">
                {hub.hero.lead}
              </RichLead>
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={hub.contact} className={`${BTN} lg:h-16`}>
                {hub.hero.cta} <ChevronRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="#approach"
                className="inline-flex h-14 items-center justify-center gap-2 border-2 border-[#1b2b36] bg-white/60 px-8 text-xs font-bold uppercase tracking-widest text-[#1b2b36] transition-colors hover:bg-white sm:text-sm lg:h-16"
              >
                How we ship
              </Link>
            </div>

            {proof.length > 0 && (
              <div className="relative z-20 mt-12 grid grid-cols-3 gap-4 border-t-2 border-[#1b2b36]/20 pt-8 sm:flex sm:flex-row sm:gap-10 lg-short:mt-7 lg-short:pt-5">
                {proof.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1">
                    <span className="text-2xl font-black text-[#1b2b36] lg:text-3xl">
                      {s.value}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#1b2b36]/70 sm:text-xs">
                      {s.label}
                    </span>
                  </div>
                ))}
                <span className="col-span-3 text-[10px] font-bold uppercase tracking-widest text-[#1b2b36]/75 sm:ml-auto sm:self-end">
                  IT helpdesk AI · case study
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: framed photo */}
        <div className="relative z-0 flex min-h-[45vw] w-full items-center justify-center overflow-hidden bg-[#f8f9fa] sm:min-h-[40vw] lg:min-h-0 lg:w-1/2">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={DIAGONAL}
          />
          <div className="z-10 mx-auto w-full max-w-[850px] px-5 py-8 sm:px-6 lg:ml-0 lg:mr-auto lg:py-12 lg:pl-0 lg:pr-10 xl:pr-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full"
            >
              <div className="relative w-full border-2 border-[#1b2b36] bg-white p-2 lg:p-3">
                <div className="relative aspect-[4/3] w-full border-2 border-[#1b2b36] lg:aspect-[5/4]">
                  <Image
                    src="/images/fabric-data-team.png"
                    alt="An engineering team reviewing an AI architecture on a glass board"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -left-2 top-8 z-20 flex items-center gap-2 border-2 border-[#1b2b36] bg-[#A8D5BA] px-3 py-2 shadow-[4px_4px_0_0_#1b2b36] sm:-left-6 sm:top-12 sm:px-4"
                >
                  <LockClosedIcon className="h-4 w-4 text-[#1b2b36]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#1b2b36] sm:text-xs">
                    Permission-aware
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute -right-2 bottom-8 z-20 flex items-center gap-2 border-2 border-[#1b2b36] bg-white px-3 py-2 shadow-[4px_4px_0_0_#1b2b36] sm:-right-6 sm:bottom-12 sm:px-4"
                >
                  <RocketLaunchIcon className="h-4 w-4 text-emerald-600" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#1b2b36] sm:text-xs">
                    Live in production
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── The problem ──────────────────────────────────────────────────────── */

const FAILURES = [
  {
    icon: ShieldAlertAnim,
    bg: "bg-rose-500",
    shadow: "shadow-[10px_10px_0_0_#1b2b36]",
    fix: "Entra ID security trimming, set up before anything is indexed.",
  },
  {
    icon: HallucinationAnim,
    bg: "bg-amber-400",
    shadow: "shadow-[10px_10px_0_0_#059669]",
    dark: true,
    fix: "RAG grounding in your own sources, with citations on every answer.",
  },
  {
    icon: UnpluggedAnim,
    bg: "bg-orange-500",
    shadow: "shadow-[10px_10px_0_0_#f97316]",
    fix: "Shipped inside Teams and the tools your people already use.",
  },
];

function Problem({ hub }) {
  const { title, cards } = hub.situation;
  return (
    <section className="relative flex flex-col justify-center border-t-8 border-[#1b2b36] bg-white py-16 lg:min-h-[calc(var(--fit-vh)-80px)] lg:py-12 lg-short:py-8">
      <div className={CONTAINER}>
        {/* Header row: heading left, intro right */}
        <div className="mb-10 grid grid-cols-1 gap-6 lg:mb-12 lg:grid-cols-12 lg:items-end lg-short:mb-7">
          <div className="lg:col-span-7">
            <p className={KICKER}>
              <span className="h-1 w-12 bg-emerald-600" />
              The reality check
            </p>
            <h2 className="text-[2.1rem] font-black uppercase leading-[0.92] tracking-tighter text-[#1b2b36] sm:text-[2.6rem] lg:text-[3.1rem] lg-short:text-[2.6rem]">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg font-semibold leading-relaxed text-[#1b2b36]/80 lg:text-xl lg-short:text-lg">
              Many AI pilots stall before production. The ones that ship can
              leak data or make things up.{" "}
              <strong className="font-black text-[#1b2b36]">
                Here&apos;s what goes wrong, and how we prevent it.
              </strong>
            </p>
          </div>
        </div>

        {/* Three failure modes side by side */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
          {cards.map((c, i) => {
            const f = FAILURES[i] ?? FAILURES[0];
            return (
              <motion.article
                key={c.title}
                {...inView}
                className={`flex flex-col border-4 border-[#1b2b36] p-6 transition-transform duration-300 hover:-translate-y-1 hover:translate-x-1 motion-reduce:transform-none lg:p-7 lg-short:p-5 ${f.shadow} ${f.dark ? "bg-[#1b2b36] text-white" : "bg-white"}`}
              >
                <div className="mb-5 flex items-center justify-between lg-short:mb-4">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center border-[3px] ${f.dark ? "border-white text-[#1b2b36] shadow-[4px_4px_0_0_#ffffff]" : "border-[#1b2b36] text-white shadow-[4px_4px_0_0_#1b2b36]"} ${f.bg}`}
                  >
                    <f.icon className="h-7 w-7" />
                  </span>
                  <span
                    className={`text-4xl font-black leading-none tracking-tighter ${f.dark ? "text-white/60" : "text-[#1b2b36]/60"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className={`mb-3 text-xl font-black uppercase leading-tight tracking-tight lg:text-[1.4rem] ${f.dark ? "text-white" : "text-[#1b2b36]"}`}
                >
                  {c.title}
                </h3>
                <p
                  className={`mb-5 text-[15.5px] font-semibold leading-relaxed lg-short:mb-4 lg-short:text-[14.5px] ${f.dark ? "text-white/85" : "text-[#1b2b36]/80"}`}
                >
                  {c.desc}
                </p>
                <div
                  className={`mt-auto flex items-start gap-3 border-t-2 pt-4 ${f.dark ? "border-white/20" : "border-[#1b2b36]/15"}`}
                >
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  <p
                    className={`text-[14px] font-bold leading-snug ${f.dark ? "text-emerald-200" : "text-emerald-800"}`}
                  >
                    <span className="uppercase tracking-wider">The fix: </span>
                    {f.fix}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── What's included (joined grid, like the deliverables grid) ───────── */

const PILLARS = [
  {
    icon: DocSearchAnim,
    bg: "bg-emerald-500",
    label: "Grounded answers",
    labelColor: "text-emerald-700",
  },
  {
    icon: LockAnim,
    bg: "bg-violet-500",
    label: "Secure rollout",
    labelColor: "text-violet-700",
  },
  {
    icon: ServerAnim,
    bg: "bg-sky-500",
    label: "Private cloud",
    labelColor: "text-sky-700",
  },
  {
    icon: BulbAnim,
    bg: "bg-amber-400",
    label: "People & habits",
    labelColor: "text-amber-700",
  },
];

function Pillars({ hub }) {
  const { title, items } = hub.offerings;
  return (
    <section className="relative border-y-2 border-[#1b2b36] bg-[#f6faf8] py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className={CONTAINER}>
        <div className="mb-8 flex flex-col justify-between gap-5 border-b-4 border-emerald-700 pb-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-block border border-emerald-700/30 bg-emerald-700/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.3em] text-emerald-800 lg:text-sm">
              [ What&apos;s included ]
            </p>
            <h2 className={H2}>{title}</h2>
          </div>
          <p className="max-w-sm border-l-[3px] border-emerald-700 bg-white/70 p-4 pl-5 text-sm font-bold leading-relaxed text-slate-700 lg:text-base">
            Everything it takes to get AI out of the lab: secure, grounded, and
            actually used by your teams.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[2px] border-[3px] border-[#1b2b36] bg-[#1b2b36] p-[2px] shadow-[12px_12px_0_0_rgba(0,0,0,1)] md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const p = PILLARS[i % PILLARS.length];
            return (
              <motion.div
                key={it.title}
                {...inView}
                className="group relative flex min-h-[320px] flex-col overflow-hidden bg-white p-6 transition-[box-shadow] duration-500 hover:shadow-[inset_0_5px_0_0_#059669,inset_0_0_0_9999px_rgba(5,150,105,0.08)] lg:min-h-[380px] lg:p-7"
              >
                <div className="mb-8 flex items-start justify-between">
                  <IconBlock
                    icon={p.icon}
                    bg={p.bg}
                    text={
                      p.bg === "bg-amber-400" ? "text-[#1b2b36]" : "text-white"
                    }
                  />
                  <span
                    aria-hidden="true"
                    className="font-mono text-[2.2rem] font-black leading-none tracking-tighter text-[#1b2b36]/60"
                  >
                    {it.code}
                  </span>
                </div>
                <p
                  className={`mb-3 inline-block self-start border-b-2 border-current/30 pb-1 text-[10px] font-black uppercase tracking-[0.2em] sm:text-xs ${p.labelColor}`}
                >
                  {p.label}
                </p>
                <h3 className="mb-4 text-[1.2rem] font-black uppercase leading-[1.1] tracking-tight text-[#1b2b36] lg:text-[1.3rem]">
                  {it.title}
                </h3>
                <p className="text-[15px] font-semibold leading-relaxed text-slate-700">
                  {it.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Approach visual: the delivery path, drawn in code ───────────────── */

const FLOW = [
  {
    icon: DocumentTextIcon,
    bg: "bg-white",
    text: "text-[#1b2b36]",
    tag: "Your data",
    title: "SharePoint · Confluence · Tickets",
  },
  {
    icon: FingerPrintIcon,
    bg: "bg-violet-500",
    text: "text-white",
    tag: "01 · Secure",
    title: "Entra ID permissions & labels",
  },
  {
    icon: CircleStackIcon,
    bg: "bg-sky-500",
    text: "text-white",
    tag: "02 · Ground",
    title: "Azure AI Search + model",
    logos: ["/svg/azure-2.svg", "/svg/azureai-color.svg"],
  },
  {
    icon: ChatBubbleOvalLeftEllipsisIcon,
    bg: "bg-emerald-500",
    text: "text-white",
    tag: "03 · Ship",
    title: "Live in Microsoft Teams",
    live: true,
  },
];

function ShipFlowVisual() {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full flex-col justify-between overflow-hidden bg-[#e6f0eb] p-6 lg:p-7"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={DIAGONAL}
      />
      <p className="relative mb-5 text-[11px] font-black uppercase tracking-[0.25em] text-[#1b2b36]/70">
        The delivery path
      </p>
      <ol className="relative flex flex-1 flex-col justify-between gap-3">
        {/* connector */}
        <span className="absolute bottom-6 left-[22px] top-6 w-[3px] bg-[#1b2b36]" />
        {!reduce && (
          <motion.span
            className="absolute left-[18px] h-[11px] w-[11px] rounded-full bg-emerald-400 ring-2 ring-[#1b2b36]"
            initial={{ top: "6%" }}
            animate={{ top: ["6%", "90%"] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 0.6,
            }}
          />
        )}
        {FLOW.map((n, i) => (
          <motion.li
            key={n.tag}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.45 }}
            className="relative flex items-center gap-3"
          >
            <span
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border-[3px] border-[#1b2b36] ${n.bg} ${n.text} shadow-[3px_3px_0_0_#1b2b36]`}
            >
              <n.icon className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1 border-2 border-[#1b2b36] bg-white px-3 py-2 shadow-[3px_3px_0_0_rgba(27,43,54,0.25)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-700">
                  {n.tag}
                </span>
                {n.live && (
                  <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-700">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
                    Live
                  </span>
                )}
                {n.logos && (
                  <span className="flex items-center gap-1">
                    {n.logos.map((l) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={l}
                        src={l}
                        alt=""
                        className="h-3.5 w-3.5 object-contain"
                      />
                    ))}
                  </span>
                )}
              </div>
              <p className="text-[13px] font-bold leading-snug text-[#1b2b36]">
                {n.title}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
      <p className="relative mt-5 border-t-2 border-[#1b2b36]/15 pt-4 text-xs font-black uppercase tracking-[0.2em] text-[#1b2b36]">
        From notebook to live environment
      </p>
    </div>
  );
}

/* ─── Our approach (framed process panel) ──────────────────────────────── */

function Approach({ hub }) {
  const { title, steps } = hub.approach;
  const icons = [ShieldCheckAnim, DatabaseFlowAnim, RocketAnim];
  const tones = ["bg-violet-500", "bg-sky-500", "bg-emerald-500"];
  return (
    <section
      id="approach"
      className="relative scroll-mt-20 bg-white py-16 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="mb-10 flex flex-col justify-between gap-6 border-b-4 border-[#1b2b36] pb-8 md:flex-row md:items-center md:gap-10">
          <h2 className="text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-none tracking-tighter text-emerald-700">
            {title.replace(/\.$/, "")}
          </h2>
          <p className="max-w-sm border border-emerald-700/40 bg-emerald-700/10 p-4 text-sm font-black uppercase tracking-[0.18em] text-[#1b2b36] md:text-right">
            Secure first, grounded second —{" "}
            <span className="text-emerald-700">production always.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 border-4 border-[#1b2b36] lg:grid-cols-12">
          <div className="relative border-b-4 border-[#1b2b36] lg:col-span-4 lg:border-b-0 lg:border-r-4">
            <ShipFlowVisual />
          </div>
          <ol className="grid grid-cols-1 bg-[#f6faf8] lg:col-span-8 lg:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.li
                  key={s.title}
                  {...inView}
                  className={`flex flex-col p-6 lg:p-7 ${i > 0 ? "border-t-4 border-[#1b2b36] lg:border-l-4 lg:border-t-0" : ""}`}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-5xl font-black leading-none tracking-tighter text-[#1b2b36]/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <IconBlock icon={Icon} bg={tones[i]} size="h-12 w-12" />
                  </div>
                  <h3 className="mb-3 text-lg font-black uppercase leading-tight tracking-tight text-[#1b2b36] lg:text-xl">
                    {s.title}
                  </h3>
                  <p className="text-[15px] font-semibold leading-relaxed text-slate-700">
                    {s.desc}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─── Case study board ─────────────────────────────────────────────────── */

function CaseStudy({ hub }) {
  const { title, stats, built } = hub.caseStudy;
  return (
    <section className="relative border-t-2 border-[#1b2b36] bg-[#f6faf8] py-16 lg:py-24">
      <div className={CONTAINER}>
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className={KICKER}>
              <span className="h-1 w-12 bg-emerald-600" />
              Case study
            </p>
            <h2 className={H2}>
              {title.replace(/\.$/, "")}
              <span className="text-emerald-600">.</span>
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-full border-2 border-emerald-700 bg-emerald-50 px-4 py-1.5 text-[11px] font-black uppercase tracking-widest text-emerald-800 md:self-auto">
            Enterprise IT · Microsoft Teams
          </span>
        </div>

        <div className="grid grid-cols-1 border-4 border-[#1b2b36] bg-white shadow-[12px_12px_0_0_rgba(5,150,105,0.35)] lg:grid-cols-12">
          <div className="p-6 lg:col-span-7 lg:p-9">
            <p className="mb-6 flex items-center gap-3 text-xs font-black uppercase tracking-[0.25em] text-[#1b2b36]">
              <WrenchScrewdriverIcon className="h-5 w-5 text-emerald-600" />{" "}
              What we built
              <span className="h-0.5 w-10 bg-emerald-500" />
            </p>
            <ol className="space-y-5">
              {built.map((b, i) => (
                <li key={b} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#1b2b36] bg-[#A8D5BA] text-[13px] font-black text-[#1b2b36]">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-[16px] font-semibold leading-relaxed text-[#1b2b36]/85">
                    {b}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col border-t-4 border-[#1b2b36] bg-[#1b2b36] text-white lg:col-span-5 lg:border-l-4 lg:border-t-0">
            <p className="flex items-center gap-3 px-6 pt-6 text-xs font-black uppercase tracking-[0.25em] text-emerald-300 lg:px-9 lg:pt-9">
              <CheckCircleIcon className="h-5 w-5" /> The outcome{" "}
              <span className="h-0.5 w-10 bg-emerald-400" />
            </p>
            <dl className="grid flex-1 grid-cols-2">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col-reverse justify-center px-6 py-7 lg:px-9 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10" : ""}`}
                >
                  <dt className="mt-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
                    {s.label}
                  </dt>
                  <dd className="text-[2.2rem] font-black leading-none tracking-tighter text-emerald-400 lg:text-[2.6rem]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href={hub.contact}
              className="m-6 mt-2 inline-flex h-12 items-center justify-center gap-2 border-2 border-white bg-white px-6 text-xs font-black uppercase tracking-widest text-[#1b2b36] transition-colors hover:bg-emerald-300 lg:mx-9 lg:mb-9"
            >
              Discuss this case <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Closing CTA card ─────────────────────────────────────────────────── */

function CTA({ hub }) {
  return (
    <section className="relative overflow-hidden border-t-2 border-[#1b2b36] bg-[#f3f8f5] py-16 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={DIAGONAL}
      />
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 overflow-hidden border-4 border-[#1b2b36] bg-white shadow-[14px_14px_0_0_#1b2b36] lg:grid-cols-12">
          <div className="relative min-h-[260px] border-b-4 border-[#1b2b36] lg:col-span-5 lg:border-b-0 lg:border-r-4">
            <Image
              src="/images/fabric/server_capabilities.png"
              alt=""
              fill
              sizes="40vw"
              className="object-cover"
            />
            <div className="absolute left-5 top-5 flex items-center gap-2 border-2 border-[#1b2b36] bg-[#A8D5BA] px-3 py-1.5 shadow-[3px_3px_0_0_#1b2b36]">
              <span className="h-2 w-2 rounded-full bg-[#1b2b36]" />
              <span className="text-[11px] font-black uppercase tracking-widest text-[#1b2b36]">
                Production-ready
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-14">
            <h2 className="mb-5 text-[2rem] font-black uppercase leading-[0.95] tracking-tighter text-[#1b2b36] sm:text-[2.6rem] lg:text-[3rem]">
              {hub.cta.title}
            </h2>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-[#1b2b36]/80 lg:text-xl">
              <RichLead strongClass="font-bold text-[#1b2b36]">
                {hub.cta.text}
              </RichLead>
            </p>
            <div className="flex flex-col gap-3 xl:flex-row">
              <Link href={hub.contact} className={BTN}>
                {hub.cta.label} <ChevronRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/microsoft/ai-foundry"
                className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap border-2 border-[#1b2b36] px-7 text-xs font-bold uppercase tracking-widest text-[#1b2b36] transition-colors hover:bg-[#e6f0eb] sm:text-[13px]"
              >
                Azure AI Foundry
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t-2 border-[#1b2b36]/10 pt-6">
              {[
                ["/svg/azureai-color.svg", "Azure AI Foundry"],
                ["/svg/copilot-icon.svg", "Microsoft Copilot"],
                ["/svg/azure-2.svg", "Azure"],
                ["/svg/microsoft-purview-seeklogo.svg", "Purview"],
              ].map(([src, n]) => (
                <li
                  key={n}
                  className="flex items-center gap-2 text-[13px] font-bold text-[#1b2b36]/80"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-5 w-5 object-contain" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AIThatShipsPage({ hub }) {
  return (
    <div className="relative overflow-x-hidden bg-white pt-16 selection:bg-emerald-500/30 md:pt-20">
      <Hero hub={hub} />
      <Problem hub={hub} />
      <Pillars hub={hub} />
      <Approach hub={hub} />
      <CaseStudy hub={hub} />
      <CTA hub={hub} />
    </div>
  );
}
