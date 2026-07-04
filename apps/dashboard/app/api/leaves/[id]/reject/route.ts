import { NextRequest } from "next/server";
import { leaveRejectionSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { getRepositoryErrorStatus, rejectLeaveRequest } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["MANAGER"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const { id } = await context.params;
    const input = leaveRejectionSchema.parse(await request.json().catch(() => ({})));
    const leave = await rejectLeaveRequest(id, input.rejectionReason, auth.user.id);
    return ok(leave);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
