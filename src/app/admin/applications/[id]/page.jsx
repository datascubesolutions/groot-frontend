// @ts-nocheck
"use client";

import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { StatusPill } from "@/components/admin/StatusPill";
import { getErrorMessage } from "@/lib/api/errors";
import { APPLICATION_STATUSES } from "@/lib/jobs";
import { formatDay } from "@/lib/utils";
import { applicationService } from "@/services/applicationService";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { toast } from "sonner";

const CARD = "rounded-2xl border border-white/5 bg-[#111111] p-6";
const CONTROL =
  "w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

// Applicants type these links, so only ever open normal web addresses.
const isWebLink = (url) => /^https?:\/\//i.test(url ?? "");

function ProfileLink({ label, url }) {
  if (!url) return null;
  return (
    <div>
      <dt className="text-gray-400">{label}</dt>
      <dd className="mt-0.5 break-all text-white">
        {isWebLink(url) ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            {url} <ExternalLink size={12} className="inline" />
          </a>
        ) : (
          url
        )}
      </dd>
    </div>
  );
}

export default function ApplicationDetailPage({ params }) {
  const { id } = use(params);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    applicationService
      .getById(id)
      .then((application) => {
        setData(application);
        setStatus(application.status);
        setNotes(application.notes ?? "");
      })
      .catch((e) => setError(getErrorMessage(e)));
  }, [id]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      setData(await applicationService.update(id, { status, notes }));
      toast.success("Application updated.");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (error)
    return (
      <div role="alert" className="py-16 text-center text-gray-300">
        <p>{error}</p>
        <Link
          href="/admin/applications"
          className="mt-3 inline-block underline"
        >
          Back to applications
        </Link>
      </div>
    );
  if (!data) return <AdminSkeleton />;

  const { applicant, job, application } = data;

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-5">
        <Link
          href="/admin/applications"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={14} /> Applications
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            {applicant.fullName}
          </h1>
          <StatusPill status={data.status} />
        </div>
        <p className="mt-1 text-sm text-gray-400">
          Applied for {job.jobTitle} on {formatDay(data.createdAt)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${CARD} space-y-4 lg:col-span-2`}>
          <h2 className="text-base font-bold text-white">Their answers</h2>
          <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-gray-200">
            {application?.coverLetter || "No written answers."}
          </p>
        </div>

        <div className="space-y-6">
          <div className={CARD}>
            <h2 className="mb-4 text-base font-bold text-white">Contact</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-gray-400">Email</dt>
                <dd className="mt-0.5 break-all text-white">
                  <a
                    href={`mailto:${applicant.email}`}
                    className="underline underline-offset-4"
                  >
                    {applicant.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-gray-400">Phone</dt>
                <dd className="mt-0.5 text-white">{applicant.phone || "–"}</dd>
              </div>
              <ProfileLink label="Resume" url={application?.resumeUrl} />
              <ProfileLink label="LinkedIn" url={applicant.linkedinUrl} />
              <ProfileLink label="Portfolio" url={applicant.portfolioUrl} />
              <ProfileLink label="GitHub" url={applicant.githubUrl} />
            </dl>
          </div>

          <form onSubmit={save} className={`${CARD} space-y-4`}>
            <h2 className="text-base font-bold text-white">Progress</h2>
            <div>
              <label
                htmlFor="application-status"
                className="mb-1.5 block text-sm text-gray-300"
              >
                Status
              </label>
              <select
                id="application-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={CONTROL}
              >
                {Object.entries(APPLICATION_STATUSES).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="application-notes"
                className="mb-1.5 block text-sm text-gray-300"
              >
                Internal notes
              </label>
              <textarea
                id="application-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={CONTROL}
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-gray-200 disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
