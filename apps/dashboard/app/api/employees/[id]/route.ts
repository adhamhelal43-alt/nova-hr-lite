import { NextRequest } from "next/server";
import { employeeSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { disableEmployee, getEmployeeById, getRepositoryErrorStatus, updateEmployee } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  const { id } = await context.params;
  if (auth.user.role === "EMPLOYEE" && auth.user.employeeId !== id) {
    return fail("You can only view your own employee profile.", 403);
  }
  const employee = await getEmployeeById(id);
  return employee ? ok(employee) : fail("Employee was not found.", 404);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);

  try {
    const { id } = await context.params;
    const input = employeeSchema.partial().parse(await request.json());
    const employee = await updateEmployee(id, input, auth.user.id);
    return ok(employee);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  const { id } = await context.params;
  try {
    const employee = await disableEmployee(id, auth.user.id);
    return ok(employee);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
