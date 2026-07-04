import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getNotificationsForUser } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  return ok(await getNotificationsForUser(auth.user.id));
}
