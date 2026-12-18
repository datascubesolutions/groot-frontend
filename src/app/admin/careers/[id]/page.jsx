// @ts-nocheck
"use client";

import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { JobForm } from "@/components/admin/JobForm";
import { getErrorMessage } from "@/lib/api/errors";
import { jobService } from "@/services/jobService";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function EditJobPage({ params }) {
  const { id } = use(params);
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    jobService
      .getById(id)
      .then(setJob)
      .catch((e) => setError(getErrorMessage(e)));
  }, [id]);

  if (error)
    return (
      <div role="alert" className="py-16 text-center text-gray-300">
        <p>{error}</p>
        <Link href="/admin/careers" className="mt-3 inline-block underline">
          Back to all jobs
        </Link>
      </div>
    );
  return job ? <JobForm job={job} /> : <AdminSkeleton />;
}
