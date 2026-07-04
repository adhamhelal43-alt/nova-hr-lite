import { LogoutButton } from "@/components/LogoutButton";
import { PageHeader } from "@/components/PageHeader";
import { getStore } from "@/lib/data";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function SettingsPage() {
  await requireDashboardRole(["HR_ADMIN"]);
  const { companySettings } = await getStore();

  return (
    <div>
      <PageHeader title="Company settings" description="Company branding, working days, hours, leave policy, attendance policy, and default language." action={<LogoutButton />} />
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-[#0F2447]">Company profile</h2>
          <label className="mt-4 block text-sm font-black">
            Company name
            <input className="mt-2 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" defaultValue={companySettings.companyName} />
          </label>
          <label className="mt-4 block text-sm font-black">
            Logo upload
            <input className="mt-2 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" type="file" />
          </label>
          <label className="mt-4 block text-sm font-black">
            Default language
            <select className="mt-2 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" defaultValue={companySettings.defaultLanguage}>
              <option value="en">English</option>
              <option value="ar">Arabic</option>
            </select>
          </label>
        </section>
        <section className="rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-[#0F2447]">Policies</h2>
          <label className="mt-4 block text-sm font-black">
            Working hours
            <div className="mt-2 grid grid-cols-2 gap-3">
              <input className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" defaultValue={companySettings.workingHoursStart} />
              <input className="rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" defaultValue={companySettings.workingHoursEnd} />
            </div>
          </label>
          <label className="mt-4 block text-sm font-black">
            Leave policy
            <textarea className="mt-2 min-h-24 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" defaultValue={companySettings.leavePolicy} />
          </label>
          <label className="mt-4 block text-sm font-black">
            Attendance policy
            <textarea className="mt-2 min-h-24 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold" defaultValue={companySettings.attendancePolicy} />
          </label>
        </section>
      </div>
    </div>
  );
}
