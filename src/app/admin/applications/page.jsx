// @ts-nocheck
"use client";

import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { confirmDelete } from "@/components/admin/confirmDelete";
import { StatusPill } from "@/components/admin/StatusPill";
import { DataTable } from "@/components/ui/DataTable";
import { getErrorMessage } from "@/lib/api/errors";
import { APPLICATION_STATUSES } from "@/lib/jobs";
import { formatDay } from "@/lib/utils";
import { applicationService } from "@/services/applicationService";
import { Search, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const CONTROL =
  "rounded-xl border border-white/10 bg-[#1a1a1a] py-2 text-sm text-white placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState(null);
  const [cursor, setCursor] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const load = useCallback(async (from) => {
    setError("");
    setLoadingMore(!!from);
    try {
      const page = await applicationService.list(from);
      setApplications((list) =>
        from ? [...list, ...page.applications] : page.applications
      );
      setCursor(page.pagination.hasMore ? page.pagination.nextCursor : null);
    } catch (e) {
      if (from) toast.error(getErrorMessage(e));
      else setError(getErrorMessage(e));
    } finally {
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const remove = (row) =>
    confirmDelete({
      title: `Delete ${row.applicant.fullName}'s application?`,
      description: "It will be removed from the admin panel.",
      onConfirm: async () => {
        try {
          await applicationService.delete(row.id);
          setApplications((list) => list.filter((a) => a.id !== row.id));
          toast.success("Application deleted.");
        } catch (e) {
          toast.error(getErrorMessage(e));
        }
      },
    });

  if (error)
    return (
      <div role="alert" className="py-16 text-center text-gray-300">
        <p>Couldn&apos;t load applications: {error}</p>
        <button type="button" onClick={() => load()} className="mt-3 underline">
          Try again
        </button>
      </div>
    );
  if (!applications) return <AdminSkeleton type="table" />;

  const query = search.trim().toLowerCase();
  const rows = applications.filter(
    (a) =>
      (!status || a.status === status) &&
      [a.applicant.fullName, a.applicant.email, a.job.jobTitle].some((v) =>
        v?.toLowerCase().includes(query)
      )
  );

  const columns = [
    {
      header: "Candidate",
      cell: (row) => (
        <Link href={`/admin/applications/${row.id}`} className="block">
          <span className="block text-[15px] font-bold text-white hover:underline">
            {row.applicant.fullName}
          </span>
          <span className="text-sm text-gray-400">{row.applicant.email}</span>
        </Link>
      ),
    },
    {
      header: "Role",
      cell: (row) => (
        <span className="text-sm text-gray-300">{row.job.jobTitle}</span>
      ),
    },
    {
      header: "Applied",
      cell: (row) => (
        <span className="whitespace-nowrap text-sm text-gray-400">
          {formatDay(row.createdAt)}
        </span>
      ),
    },
    { header: "Status", cell: (row) => <StatusPill status={row.status} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/5 pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Applications
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {applications.length}
            {cursor ? "+" : ""} received,{" "}
            {applications.filter((a) => a.status === "SUBMITTED").length} new
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${CONTROL} px-3`}
          >
            <option value="">All statuses</option>
            {Object.entries(APPLICATION_STATUSES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              aria-label="Search applications"
              placeholder="Name, email or role"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${CONTROL} w-full pl-10 pr-3 md:w-64`}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#111111] px-2">
        <DataTable
          columns={columns}
          data={rows}
          actions={(row) => (
            <button
              type="button"
              onClick={() => remove(row)}
              aria-label={`Delete ${row.applicant.fullName}'s application`}
              title="Delete"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/30 text-red-400 transition-colors hover:bg-red-500/10"
            >
              <Trash2 size={16} />
            </button>
          )}
        />
      </div>

      {cursor && (
        <div className="text-center">
          <button
            type="button"
            disabled={loadingMore}
            onClick={() => load(cursor)}
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-60"
          >
            {loadingMore ? "Loading…" : "Load older applications"}
          </button>
        </div>
      )}
    </div>
  );
}
