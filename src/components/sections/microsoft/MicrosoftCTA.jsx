// @ts-nocheck
// src/components/sections/microsoft/MicrosoftCTA.jsx
"use client";
import { InlineLeadForm } from "./InlineLeadForm";
import { CONTAINER } from "./styles";

/**
 * Closing call to action: brand panel with a short inline contact form on the
 * left (visitors can reach us without leaving the page) and stats on the right.
 */
export function MicrosoftCTA({
  title = "Ready to get started?",
  description = "We'll assess your current state and map out what a solid foundation looks like for your organization.",
  primaryCta = "Get Your Assessment",
  primaryCtaLink = "/contact",
  secondaryCta = "Talk to Our Team",
  secondaryCtaLink = "/contact",
  stats = [],
}) {
  // The form files the request under the same service the link pointed to.
  const service =
    new URLSearchParams(String(primaryCtaLink).split("?")[1] || "").get(
      "service"
    ) || undefined;
  void secondaryCta;
  void secondaryCtaLink;
  return (
    <section
      id="get-started"
      className="relative w-full scroll-mt-20 bg-gradient-to-b from-[#E7EFF9] to-[#DCE8F7] py-16 font-sans md:pt-14 md:pb-20 lg:pt-16 lg:pb-24 lg-short:py-12"
    >
      <div className={CONTAINER}>
        <div className="relative isolate grid grid-cols-1 gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B4F9C] via-[#0067B8] to-[#0A1A33] p-8 text-white shadow-[0_30px_60px_-30px_rgba(0,60,120,0.6)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14 lg-short:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
          />
          <div className={stats?.length ? "lg:col-span-8" : "lg:col-span-12"}>
            <h2 className="mb-4 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.5rem]">
              {title}
            </h2>
            <p className="mb-8 max-w-2xl text-base leading-relaxed text-white lg:text-lg">
              {description}
            </p>
            <InlineLeadForm service={service} submitLabel={primaryCta} />
          </div>

          {stats?.length > 0 && (
            <dl className="grid grid-cols-3 items-end gap-2 border-t sm:gap-6 border-white/20 pt-8 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-white/20 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex flex-col-reverse gap-1 lg:py-4 lg:first:pt-0 lg:last:pb-0"
                >
                  <dt className="text-[12px] font-medium leading-snug text-blue-100 sm:text-[13px]">
                    {stat.label}
                  </dt>
                  <dd className="whitespace-nowrap bg-gradient-to-r from-white to-sky-200 bg-clip-text text-lg font-bold min-[400px]:text-2xl tracking-tight text-transparent sm:text-3xl lg:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
