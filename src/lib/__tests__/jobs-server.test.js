// @ts-nocheck
import { FALLBACK_JOBS } from "../jobs-fallback";
import { fetchCareersPageJobs } from "../jobs-server";

const respond = (jobs, ok = true) =>
  jest.fn().mockResolvedValue({
    ok,
    json: async () => ({ result: { data: { jobs } } }),
  });

describe("fetchCareersPageJobs", () => {
  const { fetch, AbortSignal } = global;
  beforeAll(() => {
    global.AbortSignal = { timeout: () => undefined };
  });
  afterAll(() => Object.assign(global, { fetch, AbortSignal }));

  it("shows the admin panel's jobs", async () => {
    global.fetch = respond([
      { title: "Analyst", status: "PUBLISHED", isAcceptingApplications: true },
    ]);
    const jobs = await fetchCareersPageJobs();
    expect(jobs.map((j) => j.title)).toEqual(["Analyst"]);
  });

  it("stays empty when every job is closed", async () => {
    global.fetch = respond([{ title: "Analyst", status: "CLOSED" }]);
    expect(await fetchCareersPageJobs()).toEqual([]);
  });

  it("falls back to the static roles when the backend is down", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("offline"));
    expect(await fetchCareersPageJobs()).toBe(FALLBACK_JOBS);
    global.fetch = respond(undefined, false);
    expect(await fetchCareersPageJobs()).toBe(FALLBACK_JOBS);
  });
});
