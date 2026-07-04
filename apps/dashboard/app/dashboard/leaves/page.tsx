import { LeaveManagement } from "@/components/LeaveManagement";
import { PageHeader } from "@/components/PageHeader";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function LeavesPage() {
  await requireDashboardRole(["MANAGER"]);
  const { leaveBalances, leaveRequests, leaveTypes } = await getStore();

  return (
    <div>
      <PageHeader title="Leave management" description="Approve requests, reject with a reason, track balances, and maintain leave types." />
      <LeaveManagement initialBalances={leaveBalances} initialRequests={leaveRequests} leaveTypes={leaveTypes} />
    </div>
  );
}
