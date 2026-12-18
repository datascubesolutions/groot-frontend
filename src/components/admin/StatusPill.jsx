// @ts-nocheck
import { APPLICATION_STATUSES, JOB_STATUSES } from "@/lib/jobs";
import { cn } from "@/lib/utils";

const GREEN = "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
const AMBER = "border-amber-500/30 bg-amber-500/10 text-amber-400";
const BLUE = "border-blue-500/30 bg-blue-500/10 text-blue-400";
const GRAY = "border-white/15 bg-white/5 text-gray-300";

const TONES = {
  PUBLISHED: GREEN,
  DRAFT: AMBER,
  SUBMITTED: AMBER,
  UNDER_REVIEW: BLUE,
  SHORTLISTED: BLUE,
  INTERVIEW_SCHEDULED: BLUE,
  INTERVIEWED: BLUE,
  OFFER_EXTENDED: BLUE,
  OFFER_ACCEPTED: GREEN,
  HIRED: GREEN,
};

/** Status label for a job or an application. */
export function StatusPill({ status }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold",
        TONES[status] ?? GRAY
      )}
    >
      {JOB_STATUSES[status] ?? APPLICATION_STATUSES[status] ?? status}
    </span>
  );
}
