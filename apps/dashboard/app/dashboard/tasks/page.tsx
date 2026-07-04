import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function TasksPage() {
  await requireDashboardRole(["MANAGER"]);
  const { employees, tasks } = await getStore();

  return (
    <div>
      <PageHeader title="Tasks" description="Assign work to employees or teams and track due dates and progress." />
      <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <form className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-[#0F2447]">Assign task</h2>
          <input className="mt-4 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" placeholder="Task title" />
          <textarea className="mt-3 min-h-24 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" placeholder="Task details" />
          <select className="mt-3 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold">
            {employees.map((employee) => (
              <option key={employee.id}>{employee.fullName}</option>
            ))}
          </select>
          <input className="mt-3 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" type="date" />
          <button className="mt-4 w-full rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-black text-white" type="button">
            Assign task
          </button>
        </form>
        <div className="space-y-4">
          {tasks.length ? (
            tasks.map((task) => (
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm" key={task.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-[#0F2447]">{task.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-[#667085]">{task.description}</p>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
                <p className="mt-4 text-sm font-bold text-[#667085]">
                  Assignee: {task.assigneeName} - Due: {task.dueDate}
                </p>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 text-center text-sm font-bold text-[#667085] shadow-sm">
              No tasks yet. Assign the first task to start tracking work.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
