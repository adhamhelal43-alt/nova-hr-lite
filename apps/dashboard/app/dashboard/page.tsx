import { AlertTriangle, CheckCircle2, Clock, UserRoundCheck, Users } from "lucide-react";
import { AttendanceChart } from "@/components/AttendanceChart";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { getAnalytics } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function DashboardPage() {
  await requireDashboardRole(["MANAGER"]);
  const analytics = await getAnalytics();

  return (
    <div>
      <PageHeader
        title="Dashboard home"
        description="A quick, uncluttered view of today attendance, leave pressure, and recent HR activity."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard detail="Active employee records" icon={Users} label="Total employees" value={analytics.totalEmployees} />
        <StatCard detail="Checked in today" icon={UserRoundCheck} label="Present today" tone="green" value={analytics.presentToday} />
        <StatCard detail="Not marked present" icon={AlertTriangle} label="Absent today" tone="red" value={analytics.absentToday} />
        <StatCard detail="After shift start" icon={Clock} label="Late today" tone="amber" value={analytics.lateToday} />
        <StatCard detail="Need manager action" icon={CheckCircle2} label="Pending leave" value={analytics.pendingLeaveRequests} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <AttendanceChart data={analytics.attendanceTrend} />
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h3 className="text-lg font-black text-[#0F2447]">Recent activity</h3>
          <div className="mt-4 space-y-3">
            {analytics.recentActivity.length ? (
              analytics.recentActivity.map((item) => (
                <div className="rounded-2xl bg-[#F8FAFC] p-4" key={item.id}>
                  <p className="text-sm font-black">{item.action}</p>
                  <p className="mt-1 text-xs font-semibold text-[#667085]">
                    {item.entityType} - {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-[#F8FAFC] p-4 text-sm font-bold text-[#667085]">
                No recent activity yet. New admin actions will appear here.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
