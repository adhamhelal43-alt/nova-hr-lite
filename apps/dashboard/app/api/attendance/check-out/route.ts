import { NextRequest } from "next/server";
import { attendanceCheckOutSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { checkOutEmployee, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const { employeeId } = attendanceCheckOutSchema.parse(await request.json());
    if (auth.user.role === "EMPLOYEE" && auth.user.employeeId !== employeeId) {
      return fail("You can only check out for yourself.", 403);
    }
    const record = await checkOutEmployee(employeeId, auth.user.id);
    return ok(record);
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
