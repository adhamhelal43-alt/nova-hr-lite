import { EmployeeManager } from "@/components/EmployeeManager";
import { PageHeader } from "@/components/PageHeader";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function EmployeesPage() {
  await requireDashboardRole(["HR_ADMIN"]);
  const store = await getStore();

  return (
    <div>
      <PageHeader
        title="Employees"
        description="Search, filter, add, edit, disable, and open profile records for employees."
      />
      <EmployeeManager initialEmployees={store.employees} departments={store.departments} />
    </div>
  );
}
