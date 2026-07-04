import { NextRequest } from "next/server";
import { attendanceCheckInSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { checkInEmployee, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = attendanceCheckInSchema.parse(await request.json());
    if (auth.user.role === "EMPLOYEE" && auth.user.employeeId !== input.employeeId) {
      return fail("You can only check in for yourself.", 403);
    }
    const record = await checkInEmployee(input, auth.user.id);
    return ok(record, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
