// @ts-nocheck
import {
  careersPageJobs,
  EMPTY_JOB_FORM,
  formToJob,
  jobToForm,
  toPublicJob,
  validateJobForm,
} from "../jobs";

const form = {
  ...EMPTY_JOB_FORM,
  title: " Data Engineer ",
  experience: "3+ Years",
  description: "x".repeat(50),
  responsibilities: "Build things\n\n Fix things ",
  skills: "SQL, Python,, SQL",
};

describe("jobs", () => {
  it("turns form text into the backend's lists", () => {
    const job = formToJob(form);
    expect(job.title).toBe("Data Engineer");
    expect(job.responsibilities).toEqual(["Build things", "Fix things"]);
    expect(job.requirements.skills).toEqual(["SQL", "Python"]);
    expect(job.numberOfPositions).toBe(1);
  });

  it("keeps requirements the form doesn't edit", () => {
    const existing = { requirements: { education: "BSc", skills: ["Old"] } };
    expect(formToJob(form, existing).requirements).toEqual({
      education: "BSc",
      experience: "3+ Years",
      skills: ["SQL", "Python"],
    });
  });

  it("survives a round trip through the edit form", () => {
    const job = formToJob(form);
    expect(formToJob(jobToForm(job))).toEqual(job);
  });

  it("flags every field the backend would reject", () => {
    expect(validateJobForm(form)).toEqual({});
    expect(
      Object.keys(
        validateJobForm({
          ...EMPTY_JOB_FORM,
          department: "",
          location: " ",
          numberOfPositions: "0",
        })
      ).sort()
    ).toEqual([
      "department",
      "description",
      "location",
      "numberOfPositions",
      "responsibilities",
      "skills",
      "title",
    ]);
  });

  it("shows only published jobs that take applications", () => {
    const job = (title, status, isAcceptingApplications) => ({
      title,
      status,
      isAcceptingApplications,
    });
    const shown = careersPageJobs([
      job("Open", "PUBLISHED", true),
      job("Full", "PUBLISHED", false),
      job("Draft", "DRAFT", false),
      job("Closed", "CLOSED", false),
    ]);
    expect(shown.map((j) => j.title)).toEqual(["Open"]);
  });

  it("exposes only public fields and labels hybrid roles", () => {
    const job = toPublicJob({
      id: "1",
      ...formToJob({ ...form, location: "Pune", workplaceType: "HYBRID" }),
      hiringManagerEmail: "private@example.com",
    });
    expect(job.location).toBe("Pune · Hybrid");
    expect(job).not.toHaveProperty("hiringManagerEmail");
  });
});
