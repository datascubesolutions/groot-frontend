// @ts-nocheck
import { jobService } from "@/services/jobService";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { JobForm } from "../JobForm";

jest.mock("@/services/jobService", () => ({
  jobService: { create: jest.fn(), update: jest.fn() },
}));

const job = {
  id: "job_1",
  title: "Data Engineer",
  department: "Data",
  location: "Remote",
  description: "x".repeat(60),
  responsibilities: ["Build"],
  requirements: { skills: ["SQL"], education: "BSc" },
  status: "PUBLISHED",
};

async function fillNewJob() {
  await userEvent.type(screen.getByLabelText("Job title"), "Data Engineer");
  await userEvent.type(screen.getByLabelText("Description"), "x".repeat(50));
  await userEvent.type(screen.getByLabelText("Responsibilities"), "Build");
  await userEvent.type(screen.getByLabelText("Skills"), "SQL");
}

describe("JobForm", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jobService.create.mockResolvedValue({ ...job, status: "DRAFT" });
    jobService.update.mockResolvedValue(job);
  });

  it("doesn't send an incomplete job and focuses the first problem", async () => {
    render(<JobForm />);
    await userEvent.click(screen.getByRole("button", { name: "Publish job" }));
    expect(jobService.create).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Job title")).toHaveFocus();
  });

  it("creates, then publishes", async () => {
    render(<JobForm />);
    await fillNewJob();
    await userEvent.click(screen.getByRole("button", { name: "Publish job" }));
    await waitFor(() =>
      expect(jobService.update).toHaveBeenCalledWith("job_1", {
        status: "PUBLISHED",
      })
    );
    expect(jobService.create).toHaveBeenCalledTimes(1);
  });

  it("leaves drafts unpublished", async () => {
    render(<JobForm />);
    await fillNewJob();
    await userEvent.click(
      screen.getByRole("button", { name: "Save as draft" })
    );
    await waitFor(() => expect(jobService.create).toHaveBeenCalled());
    expect(jobService.update).not.toHaveBeenCalled();
  });

  it("doesn't create a duplicate when publishing fails and is retried", async () => {
    jobService.update.mockRejectedValueOnce({ error: { message: "Nope" } });
    render(<JobForm />);
    await fillNewJob();
    await userEvent.click(screen.getByRole("button", { name: "Publish job" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Publish job" })).toBeEnabled()
    );
    await userEvent.click(screen.getByRole("button", { name: "Publish job" }));
    await waitFor(() => expect(jobService.update).toHaveBeenCalledTimes(2));
    expect(jobService.create).toHaveBeenCalledTimes(1);
  });

  it("keeps a live job live when saving edits", async () => {
    render(<JobForm job={job} />);
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(jobService.update).toHaveBeenCalled());
    const [id, updates] = jobService.update.mock.calls[0];
    expect(id).toBe("job_1");
    expect(updates.status).toBe("PUBLISHED");
    expect(updates.requirements.education).toBe("BSc");
  });
});
