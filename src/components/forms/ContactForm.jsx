// @ts-nocheck
"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { AnimatePresence, m as motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { normalizePhone, PHONE_ERROR } from "@/lib/phone";
import { SERVICE_PRESETS } from "@/lib/servicePresets";
import { leadContextSummary } from "@/components/sections/microsoft/leadContext";

const InputGroup = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  required = false,
  autoComplete,
}) => (
  <div className="group space-y-1.5">
    <label
      htmlFor={name}
      className="ml-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-focus-within:text-primary"
    >
      {label}{" "}
      {required && (
        <span className="text-primary" aria-hidden="true">
          *
        </span>
      )}
      {required && <span className="sr-only">(required)</span>}
    </label>
    <div className="relative">
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "h-12 w-full rounded-xl border-2 bg-white/40 px-4 lg-short:h-11 font-medium text-foreground outline-none transition-all duration-300",
          "placeholder:text-muted-foreground",
          "hover:border-forest/60 hover:bg-white/60",
          "focus:border-primary focus:bg-white focus:shadow-[0_0_20px_rgba(34,197,94,0.1)]",
          error ? "border-red-500/50 bg-red-50/50" : "border-input"
        )}
      />
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute right-3 top-3 text-red-500"
            aria-hidden="true"
          >
            <AlertCircle size={18} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    {error && (
      <motion.p
        id={`${name}-error`}
        role="alert"
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        className="ml-1 text-xs text-red-500"
      >
        {error}
      </motion.p>
    )}
  </div>
);

const TextAreaGroup = ({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  required = false,
}) => (
  <div className="group space-y-1.5">
    <label
      htmlFor={name}
      className="ml-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-focus-within:text-primary"
    >
      {label}{" "}
      {required && (
        <span className="text-primary" aria-hidden="true">
          *
        </span>
      )}
      {required && <span className="sr-only">(required)</span>}
    </label>
    <div className="relative">
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={3}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "w-full resize-none rounded-xl border-2 bg-white/40 p-4 font-medium lg-short:h-[80px] lg-short:py-3 text-foreground outline-none transition-all duration-300",
          "placeholder:text-muted-foreground",
          "hover:border-forest/60 hover:bg-white/60",
          "focus:border-primary focus:bg-white focus:shadow-[0_0_20px_rgba(34,197,94,0.1)]",
          error ? "border-red-500/50 bg-red-50/50" : "border-input"
        )}
      />
    </div>
    {error && (
      <motion.p
        id={`${name}-error`}
        role="alert"
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        className="ml-1 text-xs text-red-500"
      >
        {error}
      </motion.p>
    )}
  </div>
);

const SelectGroup = ({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
}) => (
  <div className="group space-y-1.5">
    <label
      htmlFor={name}
      className="ml-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-focus-within:text-primary"
    >
      {label}{" "}
      {required && (
        <span className="text-primary" aria-hidden="true">
          *
        </span>
      )}
    </label>
    <div className="relative">
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        aria-required={required}
        className={cn(
          "h-12 w-full appearance-none rounded-xl lg-short:h-11 border-2 border-input bg-white/40 px-4 font-medium text-foreground outline-none transition-all duration-300",
          "hover:border-forest/60 hover:bg-white/60",
          "focus:border-primary focus:bg-white focus:shadow-[0_0_20px_rgba(34,197,94,0.1)]"
        )}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-white text-foreground">
            {opt}
          </option>
        ))}
      </select>
      <div
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-primary"
        aria-hidden="true"
      >
        <svg
          className="h-4 w-4 text-muted-foreground"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  </div>
);

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    jobTitle: "",
    serviceInterest: "Strategy & Advisory",
    message: "",
  });

  // Pre-select the service (and seed the message) from ?service= on arrival.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("service");
    const preset = key && SERVICE_PRESETS[key];
    // What the visitor told us on a Microsoft page (problems marked, estimate).
    const context = leadContextSummary();
    if (!preset && !context) return;
    const intro = preset ? `I'm interested in ${preset[1]}.` : "";
    setFormData((prev) => ({
      ...prev,
      serviceInterest: preset ? preset[0] : prev.serviceInterest,
      message:
        prev.message || [intro, context].filter(Boolean).join("\n") + " ",
    }));
  }, []);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (formData.name.trim().length < 2) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!normalizePhone(formData.phone)) newErrors.phone = PHONE_ERROR;
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    // Move keyboard/screen-reader focus to the first field that needs fixing.
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        data: {
          name: formData.name,
          email: formData.email,
          phone: normalizePhone(formData.phone),
          company: formData.company,
          subject: formData.serviceInterest,
          message: formData.jobTitle.trim()
            ? `Job Title: ${formData.jobTitle}\n\n${formData.message}`
            : formData.message,
          source: "website",
        },
      };

      const response = await fetch(
        "https://us-central1-datascube-2b74e.cloudfunctions.net/contact_create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        jobTitle: "",
        serviceInterest: "Strategy & Advisory",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      // Previously failures were silent: the spinner stopped and the visitor
      // could assume the message went through. The form keeps their input.
      toast.error("We couldn't send your message.", {
        description:
          "Please try again in a moment, or email hello@grootanalytics.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-[500px] w-full flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-md"
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
          <CheckCircle2 className="h-8 w-8 text-green-500" />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-foreground">
          Message Sent!
        </h3>
        <p className="mb-8 max-w-sm text-muted-foreground">
          Thank you for reaching out. Our team will get back to you within 24
          hours.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
          className="rounded-full"
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-white/20 bg-white/5 p-6 shadow-[0_0_50px_rgba(0,0,0,0.3)] backdrop-blur-xl md:p-8 lg:space-y-4 lg:p-7 lg-short:space-y-3 lg-short:p-5"
    >
      <div className="mb-6 space-y-2 lg:mb-2 lg:space-y-1">
        <h3 className="text-2xl font-bold text-foreground lg-short:text-xl">
          Send a Message
        </h3>
        <p className="text-sm text-muted-foreground">
          Fill out the form below and we&apos;ll get back to you shortly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-4 lg-short:gap-3">
        <InputGroup
          label="Full Name"
          name="name"
          autoComplete="name"
          placeholder="Jane Smith"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <InputGroup
          label="Email Address"
          name="email"
          autoComplete="email"
          type="email"
          placeholder="jane@company.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
      </div>

      <InputGroup
        label="Phone Number"
        name="phone"
        autoComplete="tel"
        type="tel"
        placeholder="+1 (555) 000-0000"
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
        required
      />

      <TextAreaGroup
        label="How can we help?"
        name="message"
        placeholder="Tell us about your project or data challenges..."
        value={formData.message}
        onChange={handleChange}
        error={errors.message}
        required
      />

      <details className="group rounded-xl border border-border bg-muted/30 px-4 py-3 open:pb-5">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          Add details (optional)
          <span className="text-xs font-normal text-muted-foreground group-open:hidden">
            Company, role, service
          </span>
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-4">
          <InputGroup
            label="Company Name"
            name="company"
            autoComplete="organization"
            placeholder="Your Company Ltd."
            value={formData.company}
            onChange={handleChange}
          />
          <InputGroup
            label="Job Title"
            name="jobTitle"
            autoComplete="organization-title"
            placeholder="e.g. CTO, Product Manager"
            value={formData.jobTitle}
            onChange={handleChange}
          />
          <SelectGroup
            label="Service of Interest"
            name="serviceInterest"
            value={formData.serviceInterest}
            onChange={handleChange}
            options={[
              "Strategy & Advisory",
              "Data Engineering",
              "AI & Machine Learning",
              "Cloud Infrastructure",
              "Other",
            ]}
          />
        </div>
      </details>

      <div className="flex justify-end pt-2 lg:pt-0">
        <Button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "h-12 w-full rounded-xl px-8 text-base font-medium shadow-lg shadow-primary/20 transition-all md:w-auto",
            isSubmitting
              ? "cursor-wait opacity-80"
              : "hover:scale-[1.02] hover:shadow-primary/30"
          )}
          variant="hero"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
