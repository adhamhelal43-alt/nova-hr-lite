"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Department, EmployeeProfile } from "@nova-hr-lite/shared";
import { StatusBadge } from "@/components/StatusBadge";

export function EmployeeManager({
  initialEmployees,
  departments
}: {
  initialEmployees: EmployeeProfile[];
  departments: Department[];
}) {
  const router = useRouter();
  const [employees, setEmployees] = useState(initialEmployees);
  const [query, setQuery] = useState("");
  const [filterDepartmentId, setFilterDepartmentId] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [formDepartmentId, setFormDepartmentId] = useState(departments[0]?.id ?? "");
  const [salaryMonthly, setSalaryMonthly] = useState("4200");
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [isSaving, setIsSaving] = useState(false);
  const [disablingId, setDisablingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesDepartment = filterDepartmentId === "all" || employee.departmentId === filterDepartmentId;
      const matchesStatus = statusFilter === "all" || employee.status === statusFilter;
      const matchesQuery =
        !normalized ||
        employee.fullName.toLowerCase().includes(normalized) ||
        employee.email.toLowerCase().includes(normalized) ||
        employee.jobTitle.toLowerCase().includes(normalized);
      return matchesDepartment && matchesStatus && matchesQuery;
    });
  }, [employees, filterDepartmentId, query, statusFilter]);

  async function readApiData<T>(response: Response) {
    const payload = (await response.json().catch(() => ({}))) as { data?: T; error?: string };
    if (!response.ok || !payload.data) {
      throw new Error(payload.error ?? "The request could not be completed.");
    }
    return payload.data;
  }

  async function addEmployee() {
    setError("");
    setMessage("");

    if (!name.trim() || !email.trim() || !phone.trim() || !jobTitle.trim() || !formDepartmentId) {
      setError("Add name, email, phone, job title, department, salary, and start date.");
      return;
    }

    try {
      setIsSaving(true);
      const employee = await readApiData<EmployeeProfile>(
        await fetch("/api/employees", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            fullName: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            jobTitle: jobTitle.trim(),
            departmentId: formDepartmentId,
            salaryMonthly: Number(salaryMonthly),
            startDate
          })
        })
      );
      setEmployees((current) => [employee, ...current]);
      setName("");
      setEmail("");
      setPhone("");
      setJobTitle("");
      setSalaryMonthly("4200");
      setStartDate(new Date().toISOString().slice(0, 10));
      setMessage(`${employee.fullName} was added.`);
      router.refresh();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Employee could not be added.");
    } finally {
      setIsSaving(false);
    }
  }

  async function disableEmployee(id: string) {
    setError("");
    setMessage("");
    try {
      setDisablingId(id);
      const employee = await readApiData<EmployeeProfile>(
        await fetch(`/api/employees/${id}`, {
          method: "DELETE"
        })
      );
      setEmployees((current) => current.map((item) => (item.id === id ? employee : item)));
      setMessage(`${employee.fullName} was disabled.`);
      router.refresh();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Employee could not be disabled.");
    } finally {
      setDisablingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="grid gap-3 md:grid-cols-5">
          <input
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold md:col-span-2"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search employees"
            value={query}
          />
          <select
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setFilterDepartmentId(event.target.value)}
            value={filterDepartmentId}
          >
            <option value="all">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <select
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="all">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="DISABLED">Disabled</option>
          </select>
          <input
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setName(event.target.value)}
            placeholder="New employee name"
            value={name}
          />
          <button
            className="rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-black text-white disabled:cursor-not-allowed disabled:bg-[#93C5FD]"
            onClick={addEmployee}
            disabled={isSaving}
            type="button"
          >
            {isSaving ? "Adding..." : "Add employee"}
          </button>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-5">
          <input
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            type="email"
            value={email}
          />
          <input
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Phone"
            value={phone}
          />
          <input
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setJobTitle(event.target.value)}
            placeholder="Job title"
            value={jobTitle}
          />
          <select
            className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
            onChange={(event) => setFormDepartmentId(event.target.value)}
            value={formDepartmentId}
          >
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input
              className="min-w-0 rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
              min="0"
              onChange={(event) => setSalaryMonthly(event.target.value)}
              placeholder="Salary"
              type="number"
              value={salaryMonthly}
            />
            <input
              className="min-w-0 rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
              onChange={(event) => setStartDate(event.target.value)}
              type="date"
              value={startDate}
            />
          </div>
        </div>
        {error ? (
          <div className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</div>
        ) : null}
        {message ? (
          <div className="mt-3 rounded-2xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700">{message}</div>
        ) : null}
      </div>
      <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs uppercase text-[#667085]">
              <tr>
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Manager</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filtered.length ? (
                filtered.map((employee) => (
                  <tr key={employee.id}>
                    <td className="px-5 py-4">
                      <p className="font-black text-[#0F2447]">{employee.fullName}</p>
                      <p className="text-xs font-semibold text-[#667085]">{employee.jobTitle}</p>
                    </td>
                    <td className="px-5 py-4 font-bold">{employee.departmentName}</td>
                    <td className="px-5 py-4 text-[#667085]">{employee.managerName ?? "None"}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={employee.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Link className="rounded-xl bg-blue-50 px-3 py-2 font-black text-blue-700" href={`/dashboard/employees/${employee.id}`}>
                          View
                        </Link>
                        <button
                          className="rounded-xl bg-red-50 px-3 py-2 font-black text-red-700"
                          disabled={disablingId === employee.id || employee.status === "DISABLED"}
                          onClick={() => disableEmployee(employee.id)}
                          type="button"
                        >
                          {disablingId === employee.id ? "Disabling..." : "Disable"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-5 py-10 text-center text-sm font-bold text-[#667085]" colSpan={5}>
                    No employees match the current filters. Clear the search or add a new employee.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
