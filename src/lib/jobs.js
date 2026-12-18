// @ts-nocheck
/**
 * Job posting helpers shared by the admin panel and the public careers page.
 * Values match the enums in the backend's job-posting entity.
 * @module lib/jobs
 */

export const EMPLOYMENT_TYPES = {
  FULL_TIME: "Full-Time",
  PART_TIME: "Part-Time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship",
  FREELANCE: "Freelance",
};

export const WORKPLACE_TYPES = {
  REMOTE: "Remote",
  HYBRID: "Hybrid",
  ON_SITE: "On-site",
};

export const EXPERIENCE_LEVELS = {
  ENTRY_LEVEL: "Entry level",
  JUNIOR: "Junior",
  MID_LEVEL: "Mid level",
  SENIOR: "Senior",
  LEAD: "Lead",
  PRINCIPAL: "Principal",
  EXECUTIVE: "Executive",
};

export const JOB_STATUSES = {
  DRAFT: "Draft",
  PUBLISHED: "Published",
  ON_HOLD: "On hold",
  CLOSED: "Closed",
  FILLED: "Filled",
  CANCELLED: "Cancelled",
};

export const APPLICATION_STATUSES = {
  SUBMITTED: "New",
  UNDER_REVIEW: "Under review",
  SHORTLISTED: "Shortlisted",
  INTERVIEW_SCHEDULED: "Interview scheduled",
  INTERVIEWED: "Interviewed",
  OFFER_EXTENDED: "Offer sent",
  OFFER_ACCEPTED: "Offer accepted",
  OFFER_DECLINED: "Offer declined",
  HIRED: "Hired",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn",
};

export const EMPTY_JOB_FORM = {
  title: "",
  department: "Data & Analytics",
  location: "Remote",
  workplaceType: "REMOTE",
  employmentType: "FULL_TIME",
  experienceLevel: "MID_LEVEL",
  experience: "",
  numberOfPositions: "1",
  description: "",
  responsibilities: "",
  skills: "",
};

const clean = (list) => [...new Set(list.map((s) => s.trim()).filter(Boolean))];

/** Backend job → editable form values. */
export function jobToForm(job) {
  return {
    title: job.title ?? "",
    department: job.department ?? "",
    location: job.location ?? "",
    workplaceType: job.workplaceType ?? "REMOTE",
    employmentType: job.employmentType ?? "FULL_TIME",
    experienceLevel: job.experienceLevel ?? "MID_LEVEL",
    experience: job.requirements?.experience ?? "",
    numberOfPositions: String(job.numberOfPositions ?? 1),
    description: job.description ?? "",
    responsibilities: (job.responsibilities ?? []).join("\n"),
    skills: (job.requirements?.skills ?? []).join(", "),
  };
}

/**
 * Form values → backend payload. Updates replace `requirements` as a whole, so
 * the parts this form doesn't edit (education, languages…) are carried over.
 */
export function formToJob(form, existing) {
  return {
    title: form.title.trim(),
    department: form.department.trim(),
    location: form.location.trim(),
    workplaceType: form.workplaceType,
    employmentType: form.employmentType,
    experienceLevel: form.experienceLevel,
    numberOfPositions: Number(form.numberOfPositions),
    description: form.description.trim(),
    responsibilities: clean(form.responsibilities.split("\n")),
    requirements: {
      ...existing?.requirements,
      experience: form.experience.trim(),
      skills: clean(form.skills.split(/[,\n]/)),
    },
  };
}

/** Same rules as the backend. Returns `{ field: message }`, empty when valid. */
export function validateJobForm(form) {
  const job = formToJob(form);
  const errors = {};
  if (job.title.length < 3) errors.title = "Use at least 3 characters";
  if (job.department.length < 2) errors.department = "Enter a department";
  if (!job.location) errors.location = "Enter a location";
  if (!Number.isInteger(job.numberOfPositions) || job.numberOfPositions < 1)
    errors.numberOfPositions = "Enter 1 or more";
  if (job.description.length < 50)
    errors.description = `Use at least 50 characters (${job.description.length} so far)`;
  if (!job.responsibilities.length)
    errors.responsibilities = "Add at least one, each on its own line";
  if (!job.requirements.skills.length) errors.skills = "Add at least one skill";
  return errors;
}

/** Backend job → only what the public careers page shows. */
export function toPublicJob(job) {
  const workplace = WORKPLACE_TYPES[job.workplaceType];
  const location = job.location || workplace || "";
  return {
    id: job.id,
    title: job.title,
    department: job.department,
    employmentType: job.employmentType,
    experienceLevel: job.experienceLevel,
    isRemote: job.workplaceType === "REMOTE",
    type: EMPLOYMENT_TYPES[job.employmentType] ?? "Full-Time",
    location:
      workplace && !location.toLowerCase().includes(workplace.toLowerCase())
        ? `${location} · ${workplace}`
        : location,
    experience:
      job.requirements?.experience ||
      EXPERIENCE_LEVELS[job.experienceLevel] ||
      "",
    desc: job.description ?? "",
    responsibilities: job.responsibilities ?? [],
    skills: job.requirements?.skills ?? [],
  };
}

/**
 * Cards for the public careers page: every published job that is still taking
 * applications, newest first.
 * @param {object[]} jobs Backend jobs of any status
 */
export function careersPageJobs(jobs) {
  return jobs
    .filter((j) => j.status === "PUBLISHED" && j.isAcceptingApplications)
    .map(toPublicJob);
}
