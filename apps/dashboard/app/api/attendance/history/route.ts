import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getAttendanceRecords } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  const employeeId = request.nextUrl.searchParams.get("employeeId") ?? auth.user.employeeId;
  if (!employeeId) {
    return fail("Your user is not linked to an employee profile.", 400);
  }
  if (auth.user.role === "EMPLOYEE" && auth.user.employeeId !== employeeId) {
    return fail("You can only view your own attendance history.", 403);
  }
  return ok(await getAttendanceRecords(employeeId));
}
