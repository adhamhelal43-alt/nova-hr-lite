import {
  checkIn,
  checkOut,
  createRequest,
  decideApproval,
  getApprovals,
  getAttendance,
  getRequests,
  uploadDocument
} from "@/services/mockApi";

describe("mock HR workflows", () => {
  it("creates a request and exposes it to approvals", async () => {
    const request = await createRequest({
      type: "work_from_home",
      title: "Focus day",
      description: "Need a remote day for deep work."
    });

    const requests = await getRequests();
    const approvals = await getApprovals();

    expect(request.status).toBe("pending");
    expect(requests.some((item) => item.id === request.id)).toBe(true);
    expect(approvals.some((item) => item.requestId === request.id)).toBe(true);
  });

  it("updates approval decisions", async () => {
    const approvals = await getApprovals();
    const pending = approvals.find((item) => item.status === "pending");

    expect(pending).toBeDefined();

    if (pending) {
      const updated = await decideApproval(pending.id, "approved", "Looks good.");
      expect(updated.status).toBe("approved");
      expect(updated.managerComment).toBe("Looks good.");
    }
  });

  it("tracks attendance check-in and check-out", async () => {
    await checkIn("Test office");
    const checkedIn = await getAttendance();
    expect(checkedIn.todayStatus).toBe("checked_in");

    await checkOut();
    const checkedOut = await getAttendance();
    expect(checkedOut.todayStatus).toBe("checked_out");
  });

  it("uploads employee documents", async () => {
    const document = await uploadDocument({
      title: "Test certificate",
      kind: "pdf",
      sizeLabel: "10 KB"
    });

    expect(document.title).toBe("Test certificate");
  });
});
