import { NextRequest } from "next/server";
import { notificationReadSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { getRepositoryErrorStatus, markNotificationRead } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = notificationReadSchema.parse(await request.json());
    const notification = await markNotificationRead(input.notificationId, auth.user.id);
    return ok(notification);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
