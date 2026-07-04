import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function AttendancePage() {
  await requireDashboardRole(["MANAGER"]);
  const { attendanceRecords, departments, employees } = await getStore();

  return (
    <div>
      <PageHeader title="Attendance" description="Daily attendance, date filters, department filters, manual correction, and CSV export." />
      <div className="mb-5 grid gap-3 md:grid-cols-5">
        <input className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" type="date" />
        <select className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold">
          <option>All departments</option>
          {departments.map((department) => (
            <option key={department.id}>{department.name}</option>
          ))}
        </select>
        <select className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold md:col-span-2">
          <option>All employees</option>
          {employees.map((employee) => (
            <option key={employee.id}>{employee.fullName}</option>
          ))}
        </select>
        <button className="rounded-2xl bg-[#0F2447] px-4 py-3 text-sm font-black text-white" type="button">
          Export CSV
        </button>
      </div>
      <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F8FAFC] text-xs uppercase text-[#667085]">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Check in</th>
              <th className="px-5 py-4">Check out</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Correction</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {attendanceRecords.length ? (
              attendanceRecords.map((record) => (
                <tr key={record.id}>
                  <td className="px-5 py-4 font-black">{record.employeeName}</td>
                  <td className="px-5 py-4">{record.departmentName}</td>
                  <td className="px-5 py-4">{record.checkIn ?? "--"}</td>
                  <td className="px-5 py-4">{record.checkOut ?? "--"}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-5 py-4">
                    <button className="rounded-xl bg-blue-50 px-3 py-2 font-black text-blue-700" type="button">
                      Correct
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-5 py-10 text-center text-sm font-bold text-[#667085]" colSpan={6}>
                  No attendance records yet. Check-ins and manual corrections will appear here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
