import { NextRequest } from "next/server";
import { taskSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { createTask, getRepositoryErrorStatus, getTasks } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  if (auth.user.role === "EMPLOYEE" && !auth.user.employeeId) {
    return fail("Your user is not linked to an employee profile.", 400);
  }
  return ok(await getTasks(auth.user.role === "EMPLOYEE" ? auth.user.employeeId : undefined));
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["MANAGER"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = taskSchema.parse(await request.json());
    const task = await createTask(input, auth.user);
    return ok(task, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
