// @ts-nocheck
// src/components/sections/microsoft/FAQSection.jsx
"use client";
import { AnimatePresence, m as motion } from "framer-motion";
import { ArrowRight, Download, FileText, Minus, Plus } from "lucide-react";
import Link from "@/components/ui/AppLink";
import { trackEvent } from "@/lib/analytics";
import { useId, useState } from "react";
import { BG_INDIGO, CONTAINER, EYEBROW, H2, LEAD, SECTION } from "./styles";

/** FAQ — heading on the left, accordion on the right.. */
export function FAQSection({
  title = "Frequently Asked Questions",
  faqs = [],
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const idPrefix = useId();

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className={`${SECTION} ${BG_INDIGO}`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className={EYEBROW}>FAQ</p>
            <h2 className={H2}>{title}</h2>
            <p className={LEAD}>
              Straight answers to the questions we hear most often.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0067B8] hover:text-[#005DA6] lg-short:mt-4"
            >
              Ask us something else <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Free resource for visitors not ready to talk yet. */}
            <a
              href="/ai-roadmap.pdf"
              download="Groot_Data_AI_Roadmap.pdf"
              onClick={() =>
                trackEvent("ms_resource_download", {
                  page_path: window.location.pathname,
                  resource: "ai-roadmap.pdf",
                })
              }
              className="group mt-8 flex items-center gap-4 rounded-2xl border border-[#0067B8]/15 bg-white p-4 shadow-[0_12px_32px_-18px_rgba(0,103,184,0.4)] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#0067B8]/40 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067B8] focus-visible:ring-offset-2 lg-short:mt-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-[0_6px_14px_-6px_rgba(225,29,72,0.6)]">
                <FileText className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#0067B8]">
                  Free download
                </span>
                <span className="block text-[15px] font-semibold leading-snug text-slate-900">
                  The Data &amp; AI Roadmap
                </span>
                <span className="block text-[13px] text-slate-500">
                  PDF · 11 pages · 1 MB
                </span>
              </span>
              <Download className="h-5 w-5 shrink-0 text-[#0067B8] transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-8 lg-short:gap-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const headingId = `${idPrefix}-heading-${index}`;
              const panelId = `${idPrefix}-panel-${index}`;
              return (
                <div
                  key={index}
                  className={`rounded-2xl border px-5 transition-all duration-200 lg:px-6 ${
                    isOpen
                      ? "border-[#0067B8]/25 bg-white shadow-[0_12px_32px_-16px_rgba(0,103,184,0.35)]"
                      : "border-slate-200/80 bg-white/60 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={headingId}
                      aria-expanded={isOpen}
                      {...(isOpen ? { "aria-controls": panelId } : {})}
                      onClick={() => {
                        if (!isOpen)
                          trackEvent("ms_faq_open", {
                            page_path: window.location.pathname,
                            question: faq.question,
                          });
                        setOpenIndex(isOpen ? null : index);
                      }}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0067B8] lg-short:py-3"
                    >
                      <span
                        className={`text-[16px] font-semibold leading-snug lg:text-[17px] ${isOpen ? "text-[#0067B8]" : "text-slate-900"}`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-gradient-to-br from-[#1A7FD0] to-[#0057A0] text-white shadow-[0_6px_14px_-6px_rgba(0,103,184,0.6)]" : "border border-slate-300 text-slate-500"}`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={headingId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-5 pr-12 text-[15px] leading-relaxed text-slate-700 lg-short:pb-3.5 lg-short:text-[14px]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
