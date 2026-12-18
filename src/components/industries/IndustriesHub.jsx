// @ts-nocheck
"use client";

/*
 * /industries hub — sector selector (light design).
 *
 *   1. Selector (one viewport): list of industries; hovering/focusing one
 *      updates a live preview (its dashboard, summary, stat, link).
 *   2. Proven impact (one viewport): filterable results.
 *      #our-work is the target of the /work redirect.
 *   3. CTA.
 */

import { INDUSTRIES, industryPath, RESULTS } from "@/lib/industries/data";
import { AnimatePresence, m as motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Home,
  Layers,
} from "lucide-react";
import Link from "@/components/ui/AppLink";
import { useMemo, useState } from "react";
import {
  Container,
  Eyebrow,
  Glow,
  Heading,
  ICONS,
  ResultCard,
  Screen,
  tint,
} from "./IndustrySections";
import { IndustryVisual } from "./IndustryVisuals";

const pad2 = (n) => String(n).padStart(2, "0");

function Selector() {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];
  const { accent: a, accentDark: d } = ind;

  return (
    <Screen
      hero
      tone="white"
      className="pt-6 lg:justify-start lg:pt-5 lg-short:pt-3"
    >
      <Glow accent={a} />
      <Container className="lg:flex lg:flex-1 lg:flex-col">
        <nav aria-label="Breadcrumb" className="mb-6 lg:mb-6 lg-short:mb-3">
          <ol className="flex items-center gap-1.5 text-sm text-slate-600">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded px-1 transition-colors hover:text-slate-900"
              >
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            </li>
            <li aria-current="page" className="px-1 font-medium text-slate-900">
              Industries
            </li>
          </ol>
        </nav>

        {/* Breadcrumb stays under the navbar; the content centres in the rest */}
        <div className="lg:my-auto">
          {/* Header row: headline + intro side by side (keeps the selector within one viewport) */}
          <div className="mb-8 grid grid-cols-1 gap-4 lg:mb-8 lg:grid-cols-12 lg:items-end lg:gap-12 lg-short:mb-5">
            <h1 className="text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-slate-900 sm:text-[3.25rem] lg:col-span-7 lg:text-[clamp(2.75rem,3.7vw,4rem)] lg-short:text-[2.75rem]">
              Industries{" "}
              <span
                className="transition-colors duration-500"
                style={{ color: d }}
              >
                we transform.
              </span>
            </h1>
            <p className="max-w-lg text-[17px] leading-[1.6] text-[#1b2b36] lg:col-span-5 lg:text-xl lg-short:text-[1.05rem]">
              Deep domain expertise paired with advanced AI & analytics
              engineering —{" "}
              <strong className="font-bold text-[#1b2b36]">
                mastering the distinct complexities of your vertical.
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: industry list */}
            <div className="lg:col-span-5">
              <ul className="border-t border-slate-200">
                {INDUSTRIES.map((it, i) => {
                  const Icon = ICONS[it.icon] ?? Layers;
                  const on = i === active;
                  return (
                    <li key={it.slug} className="border-b border-slate-200">
                      <Link
                        href={industryPath(it.slug)}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        className="group relative flex items-center gap-3 rounded-lg py-2.5 pl-1 pr-2 transition-colors focus-visible:bg-slate-50 lg-short:min-h-[36px] lg-short:py-[4px]"
                      >
                        <span
                          className="absolute inset-y-1.5 left-0 w-[3px] origin-top rounded-full transition-transform duration-300"
                          style={{
                            background: it.accent,
                            transform: on ? "scaleY(1)" : "scaleY(0)",
                          }}
                        />
                        <span
                          className={`w-7 pl-3 text-xs font-semibold transition-colors ${on ? "text-slate-700" : "text-slate-500"}`}
                        >
                          {pad2(i + 1)}
                        </span>
                        <span
                          className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors"
                          style={{
                            background: on
                              ? tint(it.accent, "26")
                              : "transparent",
                          }}
                        >
                          <Icon
                            className="h-4 w-4 transition-colors"
                            style={{ color: on ? it.accentDark : "#94a3b8" }}
                          />
                        </span>
                        <span
                          className={`flex-1 text-[15px] font-semibold transition-colors ${on ? "text-slate-900" : "text-slate-600 group-hover:text-slate-800"}`}
                        >
                          {it.name}
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-all ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                          style={{ color: it.accentDark }}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right: live preview (desktop) */}
            <div className="hidden lg:col-span-7 lg:flex lg:flex-col lg:justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ind.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="relative flex flex-col gap-5 lg-short:gap-3"
                >
                  <div
                    className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] opacity-70 blur-2xl"
                    style={{ background: tint(a, "2e") }}
                  />
                  <IndustryVisual
                    variant={ind.visual}
                    accent={a}
                    accentDark={d}
                    compact
                  />
                  <div className="flex items-center gap-6 rounded-2xl bg-white p-5 shadow-[0_20px_40px_-28px_rgba(15,23,42,0.4)] ring-1 ring-slate-200/80 lg-short:p-3.5">
                    <div className="min-w-0 flex-1">
                      <p
                        className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] lg-short:mb-0"
                        style={{ color: d }}
                      >
                        {pad2(active + 1)} · {ind.short}
                      </p>
                      <p className="line-clamp-2 text-[15px] leading-relaxed text-slate-700 lg-short:hidden">
                        {ind.summary}
                      </p>
                    </div>
                    {ind.stat && (
                      <div className="shrink-0 border-l border-slate-200 pl-5 text-right">
                        <div className="text-xl font-bold leading-none tracking-tight text-slate-900">
                          {ind.stat.value}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {ind.stat.label}
                        </div>
                      </div>
                    )}
                    <Link
                      href={industryPath(ind.slug)}
                      tabIndex={-1}
                      className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
                      style={{ background: d }}
                    >
                      Explore{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </Screen>
  );
}

function ProvenImpact() {
  const filters = useMemo(() => {
    const used = new Set(RESULTS.map((r) => r.industry));
    return [
      { slug: "all", short: "All results" },
      ...INDUSTRIES.filter((i) => used.has(i.slug)),
    ];
  }, []);
  const [active, setActive] = useState("all");
  const shown =
    active === "all" ? RESULTS : RESULTS.filter((r) => r.industry === active);

  return (
    <Screen tone="soft" id="our-work">
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-6 lg:mb-6 lg:flex-row lg:items-end lg-short:mb-3">
          <div>
            <Eyebrow color="#047857">Proven impact</Eyebrow>
            <Heading>Empirical results.</Heading>
          </div>
          <div
            role="tablist"
            aria-label="Filter results by industry"
            className="flex flex-wrap gap-1 rounded-2xl bg-white p-1 ring-1 ring-slate-200 sm:rounded-full"
          >
            {filters.map((f) => {
              const on = f.slug === active;
              return (
                <button
                  key={f.slug}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(f.slug)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    on
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {f.accent && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: f.accent }}
                    />
                  )}
                  {f.short}
                </button>
              );
            })}
          </div>
        </div>
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((r) => (
              <motion.div
                key={r.code}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <Link
                  href={industryPath(r.industry)}
                  className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  <ResultCard result={r} showIndustry />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </Screen>
  );
}

function HubCTA() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-[#f7f8f6] p-8 ring-1 ring-slate-200/80 sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow color="#047857">Beyond the list</Eyebrow>
              <Heading className="mb-4">Don&apos;t see your sector?</Heading>
              <p className="text-[17px] leading-[1.6] text-slate-700 lg:text-xl">
                Our foundational architectures transcend borders —{" "}
                <strong className="font-bold text-[#1b2b36]">
                  bespoke strategies tuned precisely to your domain.
                </strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#047857] px-8 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_#047857] transition-transform hover:-translate-y-0.5"
              >
                Start a Conversation{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-14 items-center gap-2 rounded-full border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-500 hover:text-slate-900"
              >
                Explore services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function IndustriesHub() {
  return (
    <div className="relative overflow-x-hidden bg-white pt-16 md:pt-20">
      <Selector />
      <ProvenImpact />
      <HubCTA />
    </div>
  );
}
