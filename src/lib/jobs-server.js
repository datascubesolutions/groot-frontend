// @ts-nocheck
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { careersPageJobs } from "@/lib/jobs";
import { FALLBACK_JOBS } from "@/lib/jobs-fallback";

/**
 * Roles for the public careers page, refreshed at most once a minute. Uses the
 * static roles if the list can't be loaded, but not when it is simply empty.
 */
export async function fetchCareersPageJobs() {
  try {
    const res = await fetch(API_ENDPOINTS.JOBS.LIST, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { pagination: { limit: 100 } } }),
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(15000),
    });
    const jobs = res.ok ? (await res.json())?.result?.data?.jobs : null;
    return Array.isArray(jobs) ? careersPageJobs(jobs) : FALLBACK_JOBS;
  } catch {
    return FALLBACK_JOBS;
  }
}
