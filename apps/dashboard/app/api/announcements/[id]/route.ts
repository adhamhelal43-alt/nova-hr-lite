import { NextRequest } from "next/server";
import { announcementSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { getRepositoryErrorStatus, updateAnnouncement } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const { id } = await context.params;
    const input = announcementSchema.partial().parse(await request.json());
    const announcement = await updateAnnouncement(id, input, auth.user.id);
    return ok(announcement);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
