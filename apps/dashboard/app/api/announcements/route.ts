import { NextRequest } from "next/server";
import { announcementSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { createAnnouncement, getAnnouncements, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  return ok(await getAnnouncements());
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = announcementSchema.parse(await request.json());
    const announcement = await createAnnouncement(input, auth.user.id);
    return ok(announcement, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
