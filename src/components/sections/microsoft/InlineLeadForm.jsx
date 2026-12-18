// @ts-nocheck
// src/components/sections/microsoft/InlineLeadForm.jsx
"use client";
import { trackConversion } from "@/lib/analytics";
import { normalizePhone, PHONE_ERROR } from "@/lib/phone";
import { SERVICE_PRESETS } from "@/lib/servicePresets";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import Link from "@/components/ui/AppLink";
import { useEffect, useId, useRef, useState } from "react";
import { leadContextSummary } from "./leadContext";

const ENDPOINT =
  "https://us-central1-datascube-2b74e.cloudfunctions.net/contact_create";

const FIELD =
  "h-12 w-full rounded-xl border border-white/25 bg-white/95 px-4 text-[15px] text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-white focus:outline-none focus:ring-2 focus:ring-sky-300";

/**
 * Short contact form inside the closing call to action, so visitors can reach
 * us without leaving the page. Four fields (the backend requires a phone
 * number); the message is pre-filled from what they told us on the page.
 */
export function InlineLeadForm({ service, submitLabel = "Contact Us" }) {
  const uid = useId();
  const preset = SERVICE_PRESETS[service];
  const intro = preset ? `I'm interested in ${preset[1]}.` : "";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const messageEdited = useRef(false);

  // Seed the message from the page context (picks, estimate). Re-run on focus
  // so an estimate made after the page loaded is still picked up.
  const seedMessage = () => {
    if (messageEdited.current) return;
    const ctx = leadContextSummary();
    setForm((f) => ({
      ...f,
      message: [intro, ctx].filter(Boolean).join("\n"),
    }));
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(seedMessage, []);

  const set = (k) => (e) => {
    if (k === "message") messageEdited.current = true;
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Please enter a valid email";
    if (!normalizePhone(form.phone)) e.phone = PHONE_ERROR;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: normalizePhone(form.phone),
            company: "",
            subject: preset ? preset[0] : "Other",
            message: `Sent from ${window.location.pathname}\n\n${form.message.trim()}`,
            source: "website",
          },
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
      trackConversion("generate_lead", {
        page_path: window.location.pathname,
        service: service || "",
        form: "microsoft_inline",
      });
    } catch (err) {
      console.error("Inline form submission failed:", err);
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur"
      >
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-300" />
        <div>
          <p className="text-lg font-semibold text-white">
            Thanks, {form.name.trim().split(" ")[0]}. We&apos;ve got your
            request.
          </p>
          <p className="mt-1 text-[15px] text-blue-100">
            We&apos;ll reply to {form.email.trim()} to set up a time.
          </p>
        </div>
      </div>
    );
  }

  const err = (k) =>
    errors[k] ? (
      <p
        id={`${uid}-${k}-err`}
        className="mt-1.5 text-[13px] font-medium text-rose-200"
      >
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor={`${uid}-name`} className="sr-only">
            Your name
          </label>
          <input
            id={`${uid}-name`}
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={set("name")}
            onFocus={seedMessage}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            className={FIELD}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="sr-only">
            Work email
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            placeholder="Work email"
            value={form.email}
            onChange={set("email")}
            onFocus={seedMessage}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={FIELD}
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="sr-only">
            Phone
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="Phone"
            value={form.phone}
            onChange={set("phone")}
            onFocus={seedMessage}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={FIELD}
          />
          {err("phone")}
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="sr-only">
          What would you like help with?
        </label>
        <textarea
          id={`${uid}-message`}
          rows={3}
          placeholder="What would you like help with?"
          value={form.message}
          onChange={set("message")}
          onFocus={seedMessage}
          className={`${FIELD} h-auto resize-none py-3 leading-relaxed`}
        />
      </div>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-center text-sm leading-snug sm:px-6 sm:text-[15px] font-semibold text-[#0067B8] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.45)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-blue-50 disabled:cursor-wait disabled:opacity-80 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0067B8]"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              {submitLabel} <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
        {status === "error" ? (
          <p role="alert" className="text-[14px] text-rose-100">
            Something went wrong. Please try again or use our{" "}
            <Link href="/contact" className="font-semibold underline">
              contact page
            </Link>
            .
          </p>
        ) : (
          <p className="text-[13px] text-blue-100">
            Prefer the full form?{" "}
            <Link
              href={service ? `/contact?service=${service}` : "/contact"}
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              Use our contact page
            </Link>
          </p>
        )}
      </div>
    </form>
  );
}
