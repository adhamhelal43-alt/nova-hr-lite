import { NextRequest } from "next/server";
import { leaveRequestSchema } from "@nova-hr-lite/shared";
import type { LeaveRequest } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { createLeaveRequest, getLeaveRequests, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  const requests = await getLeaveRequests();
  if (auth.user.role === "EMPLOYEE") {
    if (!auth.user.employeeId) {
      return fail("Your user is not linked to an employee profile.", 400);
    }
    return ok(requests.filter((item: LeaveRequest) => item.employeeId === auth.user.employeeId));
  }
  return ok(requests);
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = leaveRequestSchema.parse(await request.json());
    if (auth.user.role === "EMPLOYEE" && !auth.user.employeeId) {
      return fail("Your user is not linked to an employee profile.", 400);
    }
    if (auth.user.role === "EMPLOYEE" && auth.user.employeeId !== input.employeeId) {
      return fail("You can only create leave requests for yourself.", 403);
    }
    const leave = await createLeaveRequest(input, auth.user.id);
    return ok(leave, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
