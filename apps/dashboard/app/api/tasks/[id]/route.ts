import { NextRequest } from "next/server";
import { taskStatusSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { getRepositoryErrorStatus, getTasks, updateTaskStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const { id } = await context.params;
    const input = taskStatusSchema.parse(await request.json());
    if (auth.user.role === "EMPLOYEE") {
      if (!auth.user.employeeId) {
        return fail("Your user is not linked to an employee profile.", 400);
      }
      const ownTasks = await getTasks(auth.user.employeeId);
      if (!ownTasks.some((task) => task.id === id)) {
        return fail("You can only update your own tasks.", 403);
      }
    }
    const task = await updateTaskStatus(id, input.status, auth.user.id);
    return ok(task);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
