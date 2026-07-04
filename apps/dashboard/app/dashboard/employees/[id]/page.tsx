import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function EmployeeProfilePage({ params }: { params: Promise<{ id: string }> }) {
  await requireDashboardRole(["MANAGER"]);
  const { id } = await params;
  const store = await getStore();
  const employee = store.employees.find((item) => item.id === id);

  if (!employee) {
    notFound();
  }

  const attendance = store.attendanceRecords.filter((item) => item.employeeId === employee.id);
  const leaves = store.leaveRequests.filter((item) => item.employeeId === employee.id);

  return (
    <div>
      <PageHeader title={employee.fullName} description={`${employee.jobTitle} in ${employee.departmentName}`} />
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#2563EB] text-xl font-black text-white">
            {employee.fullName
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </div>
          <dl className="space-y-4 text-sm">
            {[
              ["Employee no", employee.employeeNo],
              ["Email", employee.email],
              ["Phone", employee.phone],
              ["Manager", employee.managerName ?? "None"],
              ["Location", employee.location],
              ["Emergency", `${employee.emergencyContact.name} - ${employee.emergencyContact.phone}`]
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-black text-[#667085]">{label}</dt>
                <dd className="mt-1 font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-[#0F2447]">Employee activity</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {attendance.map((record) => (
              <div className="rounded-2xl bg-[#F8FAFC] p-4" key={record.id}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black">{record.date}</p>
                  <StatusBadge status={record.status} />
                </div>
                <p className="mt-2 text-sm font-semibold text-[#667085]">
                  {record.checkIn ?? "--"} to {record.checkOut ?? "--"}
                </p>
              </div>
            ))}
            {leaves.map((request) => (
              <div className="rounded-2xl bg-[#F8FAFC] p-4" key={request.id}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black">{request.leaveTypeCode} leave</p>
                  <StatusBadge status={request.status} />
                </div>
                <p className="mt-2 text-sm font-semibold text-[#667085]">
                  {request.startDate} to {request.endDate}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
