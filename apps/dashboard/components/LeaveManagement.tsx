"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LeaveBalance, LeaveRequest, LeaveType } from "@nova-hr-lite/shared";
import { StatusBadge } from "@/components/StatusBadge";

export function LeaveManagement({
  initialBalances,
  initialRequests,
  leaveTypes
}: {
  initialBalances: LeaveBalance[];
  initialRequests: LeaveRequest[];
  leaveTypes: LeaveType[];
}) {
  const router = useRouter();
  const [leaveRequests, setLeaveRequests] = useState(initialRequests);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function readApiData<T>(response: Response) {
    const payload = (await response.json().catch(() => ({}))) as { data?: T; error?: string };
    if (!response.ok || !payload.data) {
      throw new Error(payload.error ?? "The request could not be completed.");
    }
    return payload.data;
  }

  async function decideLeave(requestId: string, decision: "approve" | "reject") {
    setError("");
    setMessage("");

    try {
      setBusyId(requestId);
      const body =
        decision === "reject"
          ? {
              rejectionReason: rejectionReason.trim() || "Rejected by manager."
            }
          : undefined;
      const request = await readApiData<LeaveRequest>(
        await fetch(`/api/leaves/${requestId}/${decision}`, {
          method: "POST",
          headers: body
            ? {
                "Content-Type": "application/json"
              }
            : undefined,
          body: body ? JSON.stringify(body) : undefined
        })
      );
      setLeaveRequests((current) => current.map((item) => (item.id === request.id ? request : item)));
      setMessage(`${request.employeeName}'s leave request was ${request.status.toLowerCase()}.`);
      setRejectingId(null);
      setRejectionReason("");
      router.refresh();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Leave request could not be updated.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {leaveTypes.length ? (
          leaveTypes.map((type) => (
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm" key={type.id}>
              <p className="text-lg font-black text-[#0F2447]">{type.name}</p>
              <p className="mt-2 text-3xl font-black text-[#2563EB]">{type.annualAllowance}</p>
              <p className="text-sm font-semibold text-[#667085]">days per year</p>
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 text-sm font-bold text-[#667085] shadow-sm md:col-span-3">
            No leave types configured yet. Add annual, sick, or unpaid leave before employees request time off.
          </div>
        )}
      </div>

      {error ? <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</div> : null}
      {message ? (
        <div className="mb-4 rounded-2xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700">{message}</div>
      ) : null}

      <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-[#F8FAFC] text-xs uppercase text-[#667085]">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Dates</th>
              <th className="px-5 py-4">Balance</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {leaveRequests.length ? (
              leaveRequests.map((request) => {
                const balance = initialBalances.find(
                  (item) => item.employeeId === request.employeeId && item.leaveTypeCode === request.leaveTypeCode
                );
                const isBusy = busyId === request.id;
                const isPending = request.status === "PENDING";

                return (
                  <tr key={request.id}>
                    <td className="px-5 py-4 font-black">{request.employeeName}</td>
                    <td className="px-5 py-4">{request.leaveTypeCode}</td>
                    <td className="px-5 py-4">
                      {request.startDate} to {request.endDate}
                    </td>
                    <td className="px-5 py-4">{balance?.remaining ?? "--"} days left</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={request.status} />
                    </td>
                    <td className="px-5 py-4">
                      {rejectingId === request.id ? (
                        <div className="flex min-w-72 flex-wrap gap-2">
                          <input
                            className="min-w-0 flex-1 rounded-xl border border-[#E5E7EB] px-3 py-2 font-semibold"
                            onChange={(event) => setRejectionReason(event.target.value)}
                            placeholder="Reason"
                            value={rejectionReason}
                          />
                          <button
                            className="rounded-xl bg-red-600 px-3 py-2 font-black text-white disabled:bg-red-300"
                            disabled={isBusy}
                            onClick={() => decideLeave(request.id, "reject")}
                            type="button"
                          >
                            {isBusy ? "Saving..." : "Reject"}
                          </button>
                          <button
                            className="rounded-xl bg-[#F1F5F9] px-3 py-2 font-black text-[#0F2447]"
                            onClick={() => setRejectingId(null)}
                            type="button"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            className="rounded-xl bg-green-50 px-3 py-2 font-black text-green-700 disabled:cursor-not-allowed disabled:text-green-300"
                            disabled={!isPending || isBusy}
                            onClick={() => decideLeave(request.id, "approve")}
                            type="button"
                          >
                            {isBusy ? "Saving..." : "Approve"}
                          </button>
                          <button
                            className="rounded-xl bg-red-50 px-3 py-2 font-black text-red-700 disabled:cursor-not-allowed disabled:text-red-300"
                            disabled={!isPending || isBusy}
                            onClick={() => setRejectingId(request.id)}
                            type="button"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td className="px-5 py-10 text-center text-sm font-bold text-[#667085]" colSpan={6}>
                  No leave requests yet. Employee requests will appear here for review.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
