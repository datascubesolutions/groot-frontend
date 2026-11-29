// @ts-nocheck
"use client";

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
  Phone,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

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

const CAREER_APPLY_ENDPOINT =
  "https://us-central1-datascube-2b74e.cloudfunctions.net/career_apply";

const EXPERIENCE_LEVELS = {
  1: "JUNIOR",
  2: "MID_LEVEL",
  3: "MID_LEVEL",
  5: "SENIOR",
};

/** "3+ Years" → MID_LEVEL etc., matching the backend's ExperienceLevel enum. */
function toExperienceLevel(experience = "") {
  const years = parseInt(experience, 10);
  if (!years) return "MID_LEVEL";
  const key = Object.keys(EXPERIENCE_LEVELS)
    .map(Number)
    .filter((k) => k <= years)
    .pop();
  return EXPERIENCE_LEVELS[key] ?? "JUNIOR";
}

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function ApplicationModal({ isOpen, onClose, job }) {
  const jobTitle = job?.title ?? "";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState("");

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

    setIsSubmitting(true);
    try {
      const response = await fetch(CAREER_APPLY_ENDPOINT, {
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
            resumeUrl: get("resumeUrl"),
            coverLetter: get("whyGroot"),
            screeningAnswers: {
              whyGroot: get("whyGroot"),
              dataProject: get("dataProject"),
            },
            jobId: slug(job.title),
            jobTitle: job.title,
            department: "Data & Analytics",
            employmentType: "FULL_TIME",
            experienceLevel: toExperienceLevel(job.experience),
            jobLocation: job.location,
            isRemote: /remote/i.test(job.location),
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
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-[1100px] w-[95vw] max-h-[90vh] overflow-y-auto lg:overflow-hidden p-0 border-0 bg-transparent shadow-none">
        <div className="bg-card/90 backdrop-blur-3xl rounded-2xl sm:rounded-[3rem] border border-border/50 shadow-[0_0_80px_-20px_hsl(var(--primary)/0.15)] overflow-hidden relative flex flex-col lg:flex-row min-h-[auto] lg:min-h-[760px] lg:h-[90vh]">
          {/* LEFT PANEL - CONTEXT & BRANDING */}
          <div className="w-full lg:w-[40%] bg-forest relative p-5 sm:p-8 md:p-12 text-forest-foreground flex flex-col justify-between overflow-hidden shrink-0">
            {/* Background graphics */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.25),transparent_70%)] pointer-events-none" />
            <div className="absolute bottom-0 left-[-20%] w-[400px] h-[400px] bg-[radial-gradient(circle_at_bottom_left,hsl(var(--mint)/0.15),transparent_70%)] pointer-events-none" />

            <div className="relative z-10 h-full flex flex-col">
              <div className="mb-0 md:mb-12">
                <h2 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-primary-bright mb-3 md:mb-4 flex items-center gap-2 md:gap-3">
                  <span className="w-4 md:w-6 h-px bg-primary" /> Active
                  Position
                </h2>
                <DialogTitle className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter leading-[1.1] mb-4 md:mb-6 text-background">
                  {jobTitle}
                </DialogTitle>
                <p className="text-background/80 font-medium text-sm sm:text-base md:text-lg leading-relaxed max-w-sm">
                  Join an elite engineering culture building the world&apos;s
                  most robust data platforms on the Microsoft stack.
                </p>
              </div>

              <div className="mt-8 md:mt-auto hidden md:block">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary-bright mb-8 border-b border-primary/20 pb-4">
                  What to Expect
                </h3>

                <div className="space-y-6">
                  {TIMELINE_STEPS.map((step, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-5 relative group"
                    >
                      {/* Timeline Line */}
                      {i !== TIMELINE_STEPS.length - 1 && (
                        <div className="absolute top-10 left-[1.1rem] bottom-[-24px] w-px bg-primary/20 group-hover:bg-primary/50 transition-colors" />
                      )}

                      <div className="w-9 h-9 rounded-full bg-background/5 border border-background/20 flex items-center justify-center shrink-0 text-primary-bright shadow-[0_0_15px_-3px_hsl(var(--primary)/0.3)]">
                        {step.icon}
                      </div>

                      <div className="pt-1">
                        <h4 className="font-bold text-background tracking-wide mb-1">
                          {step.title}
                        </h4>
                        <p className="text-background/60 text-sm font-medium leading-relaxed max-w-[250px]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL - THE FORM */}
          <div className="w-full lg:w-[60%] p-5 sm:p-6 md:p-8 lg:p-10 relative flex flex-col lg:overflow-y-auto custom-scrollbar">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <m.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center h-full text-center py-20"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-forest/10 text-forest rounded-full flex items-center justify-center mb-6 sm:mb-8 border border-forest/20 shadow-[0_0_60px_-10px_hsl(var(--forest)/0.4)] relative">
                    <div className="absolute inset-0 rounded-full border border-forest/30 animate-ping opacity-20" />
                    <CheckCircle2
                      size={48}
                      strokeWidth={2.5}
                      className="sm:w-14 sm:h-14"
                    />
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-foreground mb-4 tracking-tight">
                    Application Sent!
                  </h3>
                  <p className="text-lg sm:text-xl text-muted-foreground font-medium max-w-md mx-auto">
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
                  className="flex flex-col h-full"
                >
                  <div className="mb-6 sm:mb-8">
                    <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter text-foreground mb-4">
                      Submit Your Application
                    </h3>
                    <p className="text-sm sm:text-base text-forest/70 font-medium border-l-2 border-primary/50 pl-4 py-1 bg-primary/5 rounded-r-lg">
                      Fields marked with an asterisk are required.
                    </p>
                  </div>

                  <div className="space-y-4 sm:space-y-6 flex-1">
                    {/* Compact Grid for Basics */}
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="firstName"
                          className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                        >
                          First Name <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          autoComplete="given-name"
                          required
                          placeholder="Jane"
                          className="h-12 rounded-2xl border border-border/80 bg-muted/30 px-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2.5">
                        <Label
                          htmlFor="lastName"
                          className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                        >
                          Last Name <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          autoComplete="family-name"
                          required
                          placeholder="Smith"
                          className="h-12 rounded-2xl border border-border/80 bg-muted/30 px-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5 sm:gap-8">
                      <div className="space-y-2.5">
                        <Label
                          htmlFor="email"
                          className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                        >
                          Email Address <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="jane@example.com"
                          className="h-12 rounded-2xl border border-border/80 bg-muted/30 px-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2.5">
                        <Label
                          htmlFor="linkedin"
                          className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                        >
                          LinkedIn / Portfolio
                        </Label>
                        <Input
                          id="linkedin"
                          name="linkedin"
                          type="url"
                          placeholder="https://linkedin.com/in/..."
                          className="h-12 rounded-2xl border border-border/80 bg-muted/30 px-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5 sm:gap-8">
                      <div className="space-y-2.5">
                        <Label
                          htmlFor="phone"
                          className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                        >
                          Phone <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          placeholder="+1 555 000 0000"
                          className="h-12 rounded-2xl border border-border/80 bg-muted/30 px-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2.5">
                        <Label
                          htmlFor="resumeUrl"
                          className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                        >
                          Resume / CV Link{" "}
                          <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="resumeUrl"
                          name="resumeUrl"
                          type="url"
                          required
                          placeholder="Google Drive, Dropbox or OneDrive link"
                          aria-describedby="resumeUrl-hint"
                          className="h-12 rounded-2xl border border-border/80 bg-muted/30 px-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20"
                        />
                        <p
                          id="resumeUrl-hint"
                          className="ml-1 text-[11px] font-semibold text-muted-foreground"
                        >
                          Make sure the link is viewable by anyone who has it.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <Label
                        htmlFor="whyGroot"
                        className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                      >
                        Why Groot Analytics?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="whyGroot"
                        name="whyGroot"
                        required
                        placeholder="A few short sentences on why Groot interests you..."
                        className="h-20 sm:h-24 rounded-2xl border border-border/80 bg-muted/30 p-4 sm:p-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20 resize-none"
                      />
                    </div>

                    <div className="space-y-1.5 pt-1 pb-4">
                      <Label
                        htmlFor="dataProject"
                        className="text-forest/80 font-black uppercase tracking-[0.2em] text-[10px] ml-1"
                      >
                        A Data Project You&apos;re Proud Of{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="dataProject"
                        name="dataProject"
                        required
                        placeholder="Briefly describe a data puzzle, pipeline, or model you built."
                        className="h-20 sm:h-24 rounded-2xl border border-border/80 bg-muted/30 p-4 sm:p-5 text-base font-semibold text-foreground transition-all duration-300 placeholder:text-muted-foreground/60 shadow-sm hover:bg-muted/50 hover:border-border outline-none focus-visible:outline-none focus-visible:border-primary focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/20 resize-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-semibold text-destructive"
                    >
                      {formError}
                    </p>
                  )}

                  {/* Footer Area */}
                  <div className="border-t-2 border-border/30 mt-6 pt-5 sm:pt-8 -mx-5 -mb-5 px-5 pb-5 sm:-mx-6 sm:-mb-6 sm:px-6 sm:pb-6 md:-mx-8 md:-mb-8 md:px-8 md:pb-8 lg:mx-0 lg:mb-0 lg:px-0 lg:pb-0 relative z-20">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 sm:h-16 rounded-2xl bg-forest text-forest-foreground font-black tracking-[0.25em] uppercase text-[12px] sm:text-[14px] transition-all duration-500 flex items-center justify-center shadow-[0_15px_40px_-10px_hsl(var(--forest)/0.4)] hover:shadow-[0_20px_50px_-10px_hsl(var(--forest)/0.6)] hover:-translate-y-1 hover:bg-forest/90 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none group overflow-hidden relative"
                    >
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                      <span className="relative z-10 flex items-center">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                            Submitting Application...
                          </>
                        ) : (
                          "Send Application"
                        )}
                      </span>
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
