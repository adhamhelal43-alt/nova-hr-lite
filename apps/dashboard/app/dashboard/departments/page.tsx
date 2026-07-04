import { PageHeader } from "@/components/PageHeader";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function DepartmentsPage() {
  await requireDashboardRole(["MANAGER"]);
  const { departments, employees } = await getStore();

  return (
    <div>
      <PageHeader title="Departments" description="Create departments, assign managers, and review team size." />
      <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
        <form className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-[#0F2447]">New department</h2>
          <input className="mt-4 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" placeholder="Department name" />
          <select className="mt-3 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold">
            <option>Assign manager</option>
            {employees
              .filter((employee) => employee.jobTitle.toLowerCase().includes("manager"))
              .map((employee) => (
                <option key={employee.id}>{employee.fullName}</option>
              ))}
          </select>
          <button className="mt-4 w-full rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-black text-white" type="button">
            Create department
          </button>
        </form>
        <div className="grid gap-4 md:grid-cols-3">
          {departments.length ? (
            departments.map((department) => {
              const manager = employees.find((employee) => employee.id === department.managerId);
              return (
                <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm" key={department.id}>
                  <h3 className="text-xl font-black text-[#0F2447]">{department.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-[#667085]">
                    Manager: {manager?.fullName ?? "Unassigned"}
                  </p>
                  <p className="mt-4 text-3xl font-black text-[#2563EB]">{department.employeeCount}</p>
                  <p className="text-sm font-bold text-[#667085]">employees</p>
                  <button className="mt-4 rounded-2xl bg-blue-50 px-4 py-2 text-sm font-black text-blue-700" type="button">
                    Edit
                  </button>
                </div>
              );
            })
          ) : (
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 text-center text-sm font-bold text-[#667085] shadow-sm md:col-span-3">
              No departments yet. Create the first department to organize employees.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
