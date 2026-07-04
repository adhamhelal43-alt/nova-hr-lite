import { NextRequest } from "next/server";
import { payslipSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { createPayslip, getPayslips, getRepositoryErrorStatus } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  if (auth.user.role === "EMPLOYEE" && !auth.user.employeeId) {
    return fail("Your user is not linked to an employee profile.", 400);
  }
  return ok(await getPayslips(auth.user.role === "EMPLOYEE" ? auth.user.employeeId : undefined));
}

export async function POST(request: NextRequest) {
  const auth = await requireRole(request, ["HR_ADMIN"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  try {
    const input = payslipSchema.parse(await request.json());
    const payslip = await createPayslip(input, auth.user.id);
    return ok(payslip, { status: 201 });
  } catch (error) {
    return fail(parseJsonError(error), getRepositoryErrorStatus(error));
  }
}
