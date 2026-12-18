// @ts-nocheck
"use client";

import { getErrorMessage } from "@/lib/api/errors";
import {
  EMPLOYMENT_TYPES,
  EMPTY_JOB_FORM,
  EXPERIENCE_LEVELS,
  formToJob,
  jobToForm,
  validateJobForm,
  WORKPLACE_TYPES,
} from "@/lib/jobs";
import { cn } from "@/lib/utils";
import { jobService } from "@/services/jobService";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { StatusPill } from "./StatusPill";

const CONTROL =
  "w-full rounded-xl border bg-black/40 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";
const SECONDARY =
  "rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-60";
const PRIMARY =
  "inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-gray-200 disabled:opacity-60";

function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-white/5 bg-[#111111] p-6">
      <h2 className="mb-5 text-base font-bold text-white">{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

/** Create or edit a job posting. Pass `job` to edit. */
export function JobForm({ job: initialJob = null }) {
  const router = useRouter();
  // Once a new job is saved it is kept here, so trying again after a failed
  // publish updates that job instead of creating a second one.
  const [job, setJob] = useState(initialJob ?? null);
  const [form, setForm] = useState(() =>
    initialJob ? jobToForm(initialJob) : EMPTY_JOB_FORM
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(null); // null | the status being saved

  const save = async (status) => {
    const found = validateJobForm(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`job-${first}`)?.focus();
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setSaving(status);
    let saved = job;
    try {
      const data = formToJob(form, job);
      if (!saved) {
        saved = await jobService.create(data);
        setJob(saved);
        if (status !== "DRAFT") await jobService.update(saved.id, { status });
      } else {
        await jobService.update(saved.id, { ...data, status });
      }
      toast.success(
        status === "PUBLISHED"
          ? "Job is live. The careers page updates within a minute or two."
          : "Job saved. It isn't shown on the careers page."
      );
      router.push("/admin/careers");
    } catch (error) {
      toast.error(
        !job && saved
          ? `Saved as a draft, but publishing failed: ${getErrorMessage(error)}`
          : getErrorMessage(error)
      );
      setSaving(null);
    }
  };

  const field = (name, label, { hint, options, rows, wide, ...props } = {}) => {
    const id = `job-${name}`;
    const error = errors[name];
    const Control = options ? "select" : rows ? "textarea" : "input";
    return (
      <div className={cn(wide && "sm:col-span-2")}>
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-gray-200"
        >
          {label}
        </label>
        <Control
          id={id}
          rows={rows}
          value={form[name]}
          onChange={(e) => {
            setForm((f) => ({ ...f, [name]: e.target.value }));
            setErrors((x) => ({ ...x, [name]: undefined }));
          }}
          aria-invalid={!!error}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          className={cn(CONTROL, error ? "border-red-500" : "border-white/10")}
          {...props}
        >
          {options &&
            Object.entries(options).map(([value, text]) => (
              <option key={value} value={value} className="bg-[#1a1a1a]">
                {text}
              </option>
            ))}
        </Control>
        {(error || hint) && (
          <p
            id={`${id}-note`}
            className={cn(
              "mt-1.5 text-xs",
              error ? "text-red-400" : "text-gray-400"
            )}
          >
            {error || hint}
          </p>
        )}
      </div>
    );
  };

  const isLive = job?.status === "PUBLISHED";
  const spinner = (status) =>
    saving === status && <Loader2 size={16} className="animate-spin" />;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        save(isLive || !job ? "PUBLISHED" : job.status);
      }}
      className="mx-auto max-w-4xl space-y-6"
    >
      <div>
        <Link
          href="/admin/careers"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={14} /> All jobs
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            {initialJob ? "Edit job" : "Post a job"}
          </h1>
          {job && <StatusPill status={job.status} />}
        </div>
      </div>

      <Section title="Role">
        {field("title", "Job title", {
          wide: true,
          placeholder: "Azure Data Engineer",
        })}
        {field("department", "Department")}
        {field("numberOfPositions", "Number of openings", {
          type: "number",
          min: 1,
        })}
        {field("employmentType", "Employment type", {
          options: EMPLOYMENT_TYPES,
        })}
        {field("workplaceType", "Workplace", { options: WORKPLACE_TYPES })}
        {field("location", "Location", {
          placeholder: "Remote, or a city",
        })}
        {field("experienceLevel", "Seniority", { options: EXPERIENCE_LEVELS })}
        {field("experience", "Experience shown on the card", {
          placeholder: "3+ Years",
          hint: "Leave empty to show the seniority instead.",
        })}
      </Section>

      <Section title="Details">
        {field("description", "Description", {
          rows: 5,
          wide: true,
          hint: "Shown on the job card. At least 50 characters.",
        })}
        {field("responsibilities", "Responsibilities", {
          rows: 5,
          wide: true,
          hint: "One per line. Candidates see these when they apply.",
        })}
        {field("skills", "Skills", {
          wide: true,
          placeholder: "Python, SQL, PySpark",
          hint: "Separate with commas.",
        })}
      </Section>

      <div className="flex flex-wrap justify-end gap-3">
        {isLive || !job ? (
          <>
            <button
              type="button"
              disabled={!!saving}
              onClick={() => save("DRAFT")}
              className={SECONDARY}
            >
              {isLive ? "Unpublish and save" : "Save as draft"}
            </button>
            <button type="submit" disabled={!!saving} className={PRIMARY}>
              {spinner("PUBLISHED")}
              {isLive ? "Save changes" : "Publish job"}
            </button>
          </>
        ) : (
          <>
            <button type="submit" disabled={!!saving} className={SECONDARY}>
              Save without publishing
            </button>
            <button
              type="button"
              disabled={!!saving}
              onClick={() => save("PUBLISHED")}
              className={PRIMARY}
            >
              {spinner("PUBLISHED")}
              Publish job
            </button>
          </>
        )}
      </div>
    </form>
  );
}
