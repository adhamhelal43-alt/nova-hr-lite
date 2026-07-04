import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getPayslipById } from "@/lib/data";
import { requireRole } from "@/lib/rbac";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(request, ["EMPLOYEE"]);
  if (!auth.ok) return fail(auth.message, auth.status);
  const { id } = await context.params;
  const payslip = await getPayslipById(id);
  if (payslip && auth.user.role === "EMPLOYEE" && payslip.employeeId !== auth.user.employeeId) {
    return fail("You can only view your own payslips.", 403);
  }
  return payslip ? ok(payslip) : fail("Payslip was not found.", 404);
}
