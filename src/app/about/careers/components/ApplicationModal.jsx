// @ts-nocheck
"use client";

import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { AnimatePresence, m } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Code2,
  Loader2,
  Lock,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ResumeUploader } from "./ResumeUploader";

const TIMELINE_STEPS = [
  {
    icon: <Sparkles size={16} />,
    title: "Profile Review",
    desc: "Our engineering team reviews your background.",
  },
  {
    icon: <Phone size={16} />,
    title: "Introductory Call",
    desc: "A quick 30-min chat to align on goals and role.",
  },
  {
    icon: <Code2 size={16} />,
    title: "Technical Deep Dive",
    desc: "Showcase your data skills in a practical scenario.",
  },
  {
    icon: <Award size={16} />,
    title: "The Offer",
    desc: "Join the elite data engineering squad at Groot.",
  },
];

// Same field look as the contact form, so the two forms feel like one site.
const FIELD =
  "h-12 w-full rounded-xl border-2 border-input bg-white px-4 text-[15px] font-medium text-foreground shadow-[0_1px_2px_rgba(4,47,36,0.06)] outline-none transition-all duration-300 placeholder:text-muted-foreground/80 hover:border-forest/40 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

/**
 * Where resume files go. Not wired yet: the backend only accepts a resume
 * link (`resumeUrl`) and there is no file storage. Set this to an endpoint
 * that takes multipart `file` and returns `{ url }` to turn uploads on.
 */
const RESUME_UPLOAD_ENDPOINT = null;

async function uploadResume(file) {
  if (!RESUME_UPLOAD_ENDPOINT) {
    throw new Error(
      "File upload isn't available yet. Please switch to “Paste link” and share a link to your resume."
    );
  }
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(RESUME_UPLOAD_ENDPOINT, { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.url)
    throw new Error("We couldn't upload your resume. Please try again.");
  return json.url;
}

// Fine film grain for the dark panel (inline SVG noise, no network request).
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function ApplicationModal({ isOpen, onClose, job }) {
  const jobTitle = job?.title ?? "";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState("");
  const [resumeMode, setResumeMode] = useState("upload"); // upload | link
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!job) return;
    setFormError("");

    const f = new FormData(e.currentTarget);
    const get = (k) => String(f.get(k) ?? "").trim();
    const profile = get("linkedin");
    const isLinkedIn = /linkedin\.com/i.test(profile);

    // Mirror the backend's validation so people get instant, specific feedback.
    if (get("firstName").length < 2 || get("lastName").length < 2) {
      setFormError(
        "Please enter your first and last name (at least 2 characters each)."
      );
      return;
    }
    if (get("phone").replace(/[^\d+]/g, "").length < 10) {
      setFormError(
        "Please enter a valid phone number, including country code."
      );
      return;
    }

    let resumeUrl = get("resumeUrl");
    if (resumeMode === "upload" && !resumeFile) {
      setResumeError("Please add your resume, or switch to Paste link.");
      return;
    }
    if (resumeMode === "link" && !/^https?:\/\/\S+\.\S+/i.test(resumeUrl)) {
      setResumeError("Please paste a full link, starting with https://");
      return;
    }
    setResumeError("");

    setIsSubmitting(true);
    try {
      if (resumeMode === "upload") resumeUrl = await uploadResume(resumeFile);
      const response = await fetch(API_ENDPOINTS.APPLICATIONS.APPLY, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            firstName: get("firstName"),
            lastName: get("lastName"),
            email: get("email"),
            phone: get("phone"),
            ...(profile &&
              (isLinkedIn
                ? { linkedinUrl: profile }
                : { portfolioUrl: profile })),
            resumeUrl,
            // The backend doesn't store separate answers, so both go here.
            coverLetter: [
              ["Why Groot Analytics?", get("whyGroot")],
              ["A data project I'm proud of", get("dataProject")],
            ]
              .filter(([, answer]) => answer)
              .map((parts) => parts.join("\n"))
              .join("\n\n"),
            jobId: job.id,
            jobTitle: job.title,
            department: job.department,
            employmentType: job.employmentType,
            experienceLevel: job.experienceLevel,
            jobLocation: job.location,
            isRemote: job.isRemote,
            referralSource: "website",
          },
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.error) {
        const code = result.error?.details?.code || result.error?.status;
        throw new Error(
          code === "CONFLICT" ||
            /already applied/i.test(result.error?.message || "")
            ? "You've already applied for this position — we'll be in touch."
            : result.error?.details?.details?.validationErrors?.join(" ") ||
                "We couldn't submit your application. Please try again, or email careers@grootanalytics.com."
        );
      }
      setIsSuccess(true);
      setTimeout(() => handleClose(), 4000);
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset state after the close animation finishes
    setTimeout(() => {
      setIsSuccess(false);
      setIsSubmitting(false);
      setFormError("");
      setResumeError("");
      setResumeFile(null);
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="w-[95vw] max-w-[1120px] max-h-[calc(100dvh-2rem)] overflow-y-auto border-0 bg-transparent p-0 shadow-none lg:overflow-hidden">
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-[0_40px_100px_-30px_rgba(4,47,36,0.55)] ring-1 ring-forest/10 sm:rounded-3xl lg:max-h-[calc(100dvh-2rem)] lg:flex-row">
          {/* LEFT PANEL - ROLE & PROCESS */}
          <div className="relative shrink-0 overflow-hidden bg-[linear-gradient(165deg,#01140f_0%,#022a1e_50%,#043d2c_100%)] p-6 text-forest-foreground sm:p-8 lg:flex lg:w-[36%] lg:flex-col lg:px-10 lg:py-9">
            {/* Grain, one soft light source, hairline edges */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
              style={{ backgroundImage: GRAIN }}
            />
            <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-emerald-400/20 blur-[90px]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9bf8c]/60 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-px bg-gradient-to-b from-[#d9bf8c]/30 via-[#d9bf8c]/10 to-transparent lg:block" />

            <div className="relative z-10 flex h-full flex-col">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-[#d9bf8c]">
                <span className="h-px w-8 bg-[#d9bf8c]/70" />
                Now hiring
              </p>
              <DialogTitle className="mb-4 bg-gradient-to-b from-white to-emerald-50 bg-clip-text text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-transparent sm:text-4xl">
                {jobTitle}
              </DialogTitle>
              <p className="max-w-sm text-sm leading-relaxed text-emerald-50/65 sm:text-[15px]">
                Join an elite engineering culture building the world&apos;s most
                robust data platforms on the Microsoft stack.
              </p>

              {job && (job.location || job.experience) && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {[job.location, job.experience].filter(Boolean).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#d9bf8c]/30 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[#eadbb8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {!!job?.responsibilities?.length && (
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-white">
                    What you&apos;ll do
                  </h3>
                  <ul className="mt-2 max-h-40 list-disc space-y-1 overflow-y-auto pl-4 text-[13px] leading-snug text-emerald-50/75">
                    {job.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 hidden md:block lg:mt-auto lg:pt-8">
                <div className="mb-5 flex items-center gap-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d9bf8c]">
                    The process
                  </h3>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#d9bf8c]/30 to-transparent" />
                </div>
                <ol className="space-y-3.5">
                  {TIMELINE_STEPS.map((step, i) => (
                    <li
                      key={step.title}
                      className="relative flex items-start gap-4"
                    >
                      {i !== TIMELINE_STEPS.length - 1 && (
                        <span className="absolute bottom-[-14px] left-[17px] top-10 w-px bg-[#d9bf8c]/15" />
                      )}
                      <span className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-full border border-[#d9bf8c]/35 bg-white/[0.03] text-[#e4cd9d]">
                        {step.icon}
                      </span>
                      <div className="pt-0.5">
                        <h4 className="flex items-baseline gap-2 text-sm font-semibold text-white">
                          <span className="text-xs font-medium tabular-nums tracking-wider text-[#d9bf8c]/80">
                            0{i + 1}
                          </span>
                          {step.title}
                        </h4>
                        <p className="text-[13px] leading-snug text-emerald-50/55">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL - THE FORM */}
          <div className="relative flex min-w-0 flex-1 flex-col bg-[radial-gradient(ellipse_80%_50%_at_100%_0%,hsl(var(--primary)/0.10),transparent_60%),linear-gradient(to_bottom,#ecfdf5,#ffffff_40%)] p-6 sm:p-8 lg:overflow-y-auto lg:px-9 lg:py-8">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <m.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex h-full flex-col items-center justify-center py-12 text-center"
                >
                  <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-forest text-white shadow-[0_20px_50px_-15px_hsl(var(--forest)/0.7)]">
                    <div className="absolute inset-0 animate-ping rounded-full border-2 border-primary/40 opacity-30" />
                    <CheckCircle2 size={48} strokeWidth={2.5} />
                  </div>
                  <h3 className="mb-3 text-3xl font-bold tracking-tight text-foreground">
                    Application sent!
                  </h3>
                  <p className="mx-auto max-w-md text-base text-muted-foreground sm:text-lg">
                    Thanks for applying for the {jobTitle} role. Our engineering
                    team will review your profile and be in touch.
                  </p>
                </m.div>
              ) : (
                <m.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="lg:pr-12">
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">
                      Submit your{" "}
                      <span className="bg-gradient-to-r from-forest to-emerald-600 bg-clip-text text-transparent">
                        application
                      </span>
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Takes about 3 minutes. Fields marked{" "}
                      <span className="font-semibold text-primary">*</span> are
                      required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <Field id="firstName" label="First name" required>
                      <Input
                        id="firstName"
                        name="firstName"
                        autoComplete="given-name"
                        required
                        placeholder="Jane"
                        className={FIELD}
                      />
                    </Field>
                    <Field id="lastName" label="Last name" required>
                      <Input
                        id="lastName"
                        name="lastName"
                        autoComplete="family-name"
                        required
                        placeholder="Smith"
                        className={FIELD}
                      />
                    </Field>
                    <Field id="email" label="Email address" required>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="jane@example.com"
                        className={FIELD}
                      />
                    </Field>
                    <Field id="phone" label="Phone" required>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="+1 555 000 0000"
                        className={FIELD}
                      />
                    </Field>
                    <div className="sm:col-span-1 xl:col-span-2">
                      <Field id="linkedin" label="LinkedIn / Portfolio">
                        <Input
                          id="linkedin"
                          name="linkedin"
                          type="url"
                          placeholder="https://linkedin.com/in/…"
                          className={FIELD}
                        />
                      </Field>
                    </div>
                  </div>

                  <ResumeUploader
                    mode={resumeMode}
                    onModeChange={(v) => {
                      setResumeMode(v);
                      setResumeError("");
                      setFormError("");
                    }}
                    file={resumeFile}
                    onFileChange={(f) => {
                      setResumeFile(f);
                      if (f) setResumeError("");
                    }}
                    error={resumeError}
                    inputClassName={FIELD}
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field id="whyGroot" label="Why Groot Analytics?" required>
                      <Textarea
                        id="whyGroot"
                        name="whyGroot"
                        required
                        placeholder="A few short sentences on why Groot interests you…"
                        className={`${FIELD} h-24 resize-none py-3 leading-relaxed`}
                      />
                    </Field>
                    <Field
                      id="dataProject"
                      label="A data project you're proud of"
                      required
                    >
                      <Textarea
                        id="dataProject"
                        name="dataProject"
                        required
                        placeholder="A pipeline, model or data puzzle you built…"
                        className={`${FIELD} h-24 resize-none py-3 leading-relaxed`}
                      />
                    </Field>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-semibold text-destructive"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col-reverse items-stretch gap-3 border-t border-forest/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Lock className="h-3.5 w-3.5 text-primary" />
                      We only use your details for this application.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-forest via-[#0a6b52] to-forest bg-[length:200%_100%] px-8 text-[15px] font-semibold text-white shadow-[0_12px_30px_-10px_hsl(var(--forest)/0.7)] ring-1 ring-inset ring-white/10 transition-all duration-500 hover:-translate-y-0.5 hover:bg-[position:100%_0] hover:shadow-[0_18px_40px_-12px_hsl(var(--forest)/0.8)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          Send application
                          <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                </m.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Label + control + optional hint, styled like the contact form. */
function Field({ id, label, required, hint, children }) {
  return (
    <div className="group space-y-1.5">
      <Label
        htmlFor={id}
        className="ml-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-focus-within:text-primary"
      >
        {label} {required && <span className="text-primary">*</span>}
      </Label>
      {children}
      {hint && (
        <p
          id={`${id}-hint`}
          className="ml-1 text-xs leading-snug text-muted-foreground"
        >
          {hint}
        </p>
      )}
    </div>
  );
}
