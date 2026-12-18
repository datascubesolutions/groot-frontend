// @ts-nocheck
"use client";

import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { confirmDelete } from "@/components/admin/confirmDelete";
import { StatusPill } from "@/components/admin/StatusPill";
import { DataTable } from "@/components/ui/DataTable";
import { getErrorMessage } from "@/lib/api/errors";
import { EMPLOYMENT_TYPES, toPublicJob } from "@/lib/jobs";
import { cn, formatDay } from "@/lib/utils";
import { jobService } from "@/services/jobService";
import { ExternalLink, PencilLine, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const FILTERS = {
  ALL: "All",
  PUBLISHED: "Published",
  DRAFT: "Drafts",
  CLOSED: "Closed",
};
const ICON_BUTTON =
  "flex h-8 w-8 items-center justify-center rounded-lg border transition-colors disabled:opacity-50";

const matches = (job, filter) =>
  filter === "ALL" ||
  (filter === "CLOSED"
    ? !["PUBLISHED", "DRAFT"].includes(job.status)
    : job.status === filter);

export default function AdminCareersPage() {
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [busy, setBusy] = useState(""); // id of the job being changed

  const load = useCallback(async () => {
    setError("");
    try {
      setJobs(await jobService.list());
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const setStatus = async (job, status) => {
    setBusy(job.id);
    try {
      const updated = await jobService.update(job.id, { status });
      setJobs((list) => list.map((j) => (j.id === job.id ? updated : j)));
      toast.success(
        status === "PUBLISHED"
          ? "Job is live. The careers page updates within a minute or two."
          : "Job closed. It leaves the careers page within a minute or two."
      );
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally {
      setBusy("");
    }
  };

  const remove = (job) =>
    confirmDelete({
      title: `Delete “${job.title}”?`,
      description:
        "It will be removed from the admin panel and the careers page. To stop applications but keep the job, close it instead.",
      onConfirm: async () => {
        setBusy(job.id);
        try {
          await jobService.delete(job.id);
          setJobs((list) => list.filter((j) => j.id !== job.id));
          toast.success("Job deleted.");
        } catch (e) {
          toast.error(getErrorMessage(e));
        } finally {
          setBusy("");
        }
      },
    });

  if (error)
    return (
      <div role="alert" className="py-16 text-center text-gray-300">
        <p>Couldn&apos;t load jobs: {error}</p>
        <button type="button" onClick={load} className="mt-3 underline">
          Try again
        </button>
      </div>
    );
  if (!jobs) return <AdminSkeleton type="table" />;

  const columns = [
    {
      header: "Job",
      cell: (job) => (
        <Link href={`/admin/careers/${job.id}`} className="block">
          <span className="block text-[15px] font-bold text-white hover:underline">
            {job.title}
          </span>
          <span className="text-sm text-gray-400">{job.department}</span>
        </Link>
      ),
    },
    {
      header: "Type",
      cell: (job) => (
        <span className="text-sm text-gray-300">
          {EMPLOYMENT_TYPES[job.employmentType] ?? job.employmentType}
        </span>
      ),
    },
    {
      header: "Location",
      cell: (job) => (
        <span className="text-sm text-gray-300">
          {toPublicJob(job).location}
        </span>
      ),
    },
    {
      header: "Added",
      cell: (job) => (
        <span className="whitespace-nowrap text-sm text-gray-400">
          {formatDay(job.createdAt)}
        </span>
      ),
    },
    { header: "Status", cell: (job) => <StatusPill status={job.status} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/5 pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Careers
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Published jobs appear on the{" "}
            <a
              href="/about/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gray-200 underline underline-offset-4"
            >
              careers page <ExternalLink size={12} />
            </a>
          </p>
        </div>
        <Link
          href="/admin/careers/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-gray-200"
        >
          <Plus size={16} /> Post a job
        </Link>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
        {Object.entries(FILTERS).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              filter === key
                ? "border-white bg-white text-black"
                : "border-white/15 text-gray-300 hover:bg-white/5"
            )}
          >
            {label} ({jobs.filter((j) => matches(j, key)).length})
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#111111] px-2">
        <DataTable
          columns={columns}
          data={jobs.filter((j) => matches(j, filter))}
          actions={(job) => (
            <>
              <button
                type="button"
                disabled={!!busy}
                onClick={() =>
                  setStatus(
                    job,
                    job.status === "PUBLISHED" ? "CLOSED" : "PUBLISHED"
                  )
                }
                className="h-8 rounded-lg border border-white/15 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-50"
              >
                {job.status === "PUBLISHED" ? "Close" : "Publish"}
              </button>
              <Link
                href={`/admin/careers/${job.id}`}
                aria-label={`Edit ${job.title}`}
                title="Edit"
                className={cn(
                  ICON_BUTTON,
                  "border-white/15 text-gray-200 hover:bg-white/10"
                )}
              >
                <PencilLine size={16} />
              </Link>
              <button
                type="button"
                disabled={!!busy}
                onClick={() => remove(job)}
                aria-label={`Delete ${job.title}`}
                title="Delete"
                className={cn(
                  ICON_BUTTON,
                  "border-red-500/30 text-red-400 hover:bg-red-500/10"
                )}
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
        />
      </div>
    </div>
  );
}
