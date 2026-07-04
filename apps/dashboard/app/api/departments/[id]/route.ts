import { NextRequest } from "next/server";
import { departmentSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { getRepositoryErrorStatus, updateDepartment } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const { id } = await context.params;
    const input = departmentSchema.partial().parse(await request.json());
    const department = await updateDepartment(id, input, auth.user.id);
    return ok(department);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
