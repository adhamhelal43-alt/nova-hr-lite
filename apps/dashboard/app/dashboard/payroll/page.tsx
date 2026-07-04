import { PageHeader } from "@/components/PageHeader";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function PayrollPage() {
  await requireDashboardRole(["HR_ADMIN"]);
  const { employees, payslips } = await getStore();

  return (
    <div>
      <PageHeader title="Payroll" description="Monthly salary records, payslip visibility, and PDF upload status." />
      <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F8FAFC] text-xs uppercase text-[#667085]">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Month</th>
              <th className="px-5 py-4">Gross</th>
              <th className="px-5 py-4">Deductions</th>
              <th className="px-5 py-4">Net</th>
              <th className="px-5 py-4">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {payslips.length ? (
              payslips.map((payslip) => {
                const employee = employees.find((item) => item.id === payslip.employeeId);
                return (
                  <tr key={payslip.id}>
                    <td className="px-5 py-4 font-black">{employee?.fullName ?? payslip.employeeId}</td>
                    <td className="px-5 py-4">{payslip.month}</td>
                    <td className="px-5 py-4">${payslip.grossSalary.toLocaleString()}</td>
                    <td className="px-5 py-4">${payslip.deductions.toLocaleString()}</td>
                    <td className="px-5 py-4 font-black text-[#0F2447]">${payslip.netSalary.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <button className="rounded-xl bg-blue-50 px-3 py-2 font-black text-blue-700" type="button">
                        Manage PDF
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td className="px-5 py-10 text-center text-sm font-bold text-[#667085]" colSpan={6}>
                  No payslips yet. Create the first payslip after payroll is finalized.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
