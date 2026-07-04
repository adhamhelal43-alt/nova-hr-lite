import { NextRequest } from "next/server";
import { departmentSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { createDepartment, getDepartments, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["MANAGER"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  return ok(await getDepartments());
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = departmentSchema.parse(await request.json());
    const department = await createDepartment(input, auth.user.id);
    return ok(department, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
