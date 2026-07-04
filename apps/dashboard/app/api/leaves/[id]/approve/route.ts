import { NextRequest } from "next/server";
import { fail, ok, parseJsonError } from "@/lib/api";
import { approveLeaveRequest, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["MANAGER"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const { id } = await context.params;
    const leave = await approveLeaveRequest(id, auth.user.id);
    return ok(leave);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
