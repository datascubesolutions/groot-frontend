// @ts-nocheck
/**
 * Job posting API calls for the admin panel.
 * @module services/jobService
 */
import { authPost } from "@/lib/api/auth";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

const { JOBS } = API_ENDPOINTS;
const job = (res) => res.result.data.job;

export const jobService = {
  list: async () => {
    const res = await authPost(JOBS.LIST, {
      data: { pagination: { limit: 100 } },
    });
    return res.result.data.jobs;
  },
  getById: async (jobId) => job(await authPost(JOBS.GET, { data: { jobId } })),
  /** New jobs always start as drafts; publish with `update`. */
  create: async (data) => job(await authPost(JOBS.CREATE, { data })),
  update: async (jobId, updates) =>
    job(await authPost(JOBS.UPDATE, { data: { jobId, updates } })),
  delete: (jobId) => authPost(JOBS.DELETE, { data: { jobId } }),
};
