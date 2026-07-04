import {
  Bell,
  Building2,
  CalendarCheck,
  ClipboardList,
  Home,
  Megaphone,
  ReceiptText,
  Settings,
  Users,
  type LucideIcon
} from "lucide-react";
import Link from "next/link";
import type { User, UserRole } from "@nova-hr-lite/shared";
import { hasRole } from "@/lib/rbac";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home, minRole: "MANAGER" },
  { href: "/dashboard/employees", label: "Employees", icon: Users, minRole: "HR_ADMIN" },
  { href: "/dashboard/departments", label: "Departments", icon: Building2, minRole: "MANAGER" },
  { href: "/dashboard/attendance", label: "Attendance", icon: CalendarCheck, minRole: "MANAGER" },
  { href: "/dashboard/leaves", label: "Leave", icon: ClipboardList, minRole: "MANAGER" },
  { href: "/dashboard/payroll", label: "Payroll", icon: ReceiptText, minRole: "HR_ADMIN" },
  { href: "/dashboard/announcements", label: "Announcements", icon: Megaphone, minRole: "HR_ADMIN" },
  { href: "/dashboard/tasks", label: "Tasks", icon: Bell, minRole: "MANAGER" },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, minRole: "HR_ADMIN" }
] satisfies Array<{ href: string; label: string; icon: LucideIcon; minRole: UserRole }>;

export function DashboardShell({ children, user }: { children: React.ReactNode; user: User }) {
  const visibleNavItems = navItems.filter((item) => hasRole(user.role, [item.minRole]));

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#111827]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#E5E7EB] bg-[#0F2447] p-5 text-white lg:block">
        <div className="mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-xl font-black">
            N
          </div>
          <h1 className="mt-4 text-2xl font-black tracking-tight">NOVA HR Lite</h1>
          <p className="mt-1 text-sm text-blue-100">Simple HR operations</p>
        </div>
        <nav className="space-y-1">
          {visibleNavItems.map((item) => (
            <Link
              className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold text-blue-50 transition hover:bg-white/10"
              href={item.href}
              key={item.href}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-[#E5E7EB] bg-white/90 px-4 py-4 backdrop-blur lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#2563EB]">Admin dashboard</p>
              <h2 className="text-2xl font-black text-[#0F2447]">NOVA HR Lite</h2>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] font-black text-white">
                {user.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-black">{user.name}</p>
                <p className="text-xs font-bold text-[#667085]">{user.role.replace("_", " ")}</p>
              </div>
            </div>
          </div>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {visibleNavItems.map((item) => (
              <Link
                className="flex shrink-0 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-bold"
                href={item.href}
                key={item.href}
              >
                <item.icon className="h-4 w-4 text-[#2563EB]" />
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
