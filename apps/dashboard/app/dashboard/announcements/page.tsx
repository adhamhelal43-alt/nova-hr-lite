import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function AnnouncementsPage() {
  await requireDashboardRole(["HR_ADMIN"]);
  const { announcements, departments } = await getStore();

  return (
    <div>
      <PageHeader title="Announcements" description="Create, target, publish, unpublish, and track read count." />
      <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <form className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-[#0F2447]">Create announcement</h2>
          <input className="mt-4 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" placeholder="Title" />
          <textarea className="mt-3 min-h-28 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" placeholder="Message" />
          <select className="mt-3 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold">
            <option>All employees</option>
            {departments.map((department) => (
              <option key={department.id}>{department.name}</option>
            ))}
          </select>
          <button className="mt-4 w-full rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-black text-white" type="button">
            Publish
          </button>
        </form>
        <div className="space-y-4">
          {announcements.length ? (
            announcements.map((announcement) => (
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm" key={announcement.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-[#0F2447]">{announcement.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-[#667085]">{announcement.body}</p>
                  </div>
                  <StatusBadge status={announcement.published ? "PUBLISHED" : "DRAFT"} />
                </div>
                <p className="mt-4 text-sm font-bold text-[#667085]">
                  Target: {announcement.targetLabel} - Read count: {announcement.readCount}
                </p>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 text-center text-sm font-bold text-[#667085] shadow-sm">
              No announcements yet. Draft one to notify employees.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
