// @ts-nocheck
/**
 * Job application API calls for the admin panel.
 * @module services/applicationService
 */
import { authPost } from "@/lib/api/auth";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

const { APPLICATIONS } = API_ENDPOINTS;

export const applicationService = {
  /** One page of applications, newest first: `{ applications, pagination }`. */
  list: async (cursor) => {
    const res = await authPost(APPLICATIONS.LIST, {
      data: { pagination: { limit: 50, ...(cursor && { cursor }) } },
    });
    return res.result.data;
  },
  getById: async (applicationId) => {
    const res = await authPost(APPLICATIONS.GET, { data: { applicationId } });
    return res.result.data.application;
  },
  update: async (applicationId, updates) => {
    const res = await authPost(APPLICATIONS.UPDATE, {
      data: { applicationId, updates },
    });
    return res.result.data.application;
  },
  delete: (applicationId) =>
    authPost(APPLICATIONS.DELETE, { data: { applicationId } }),
};
