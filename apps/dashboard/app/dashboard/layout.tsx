import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/DashboardShell";
import { getCurrentUserFromCookies } from "@/lib/auth";

export default async function Layout({ children }: { children: React.ReactNode }) {
  let user = null;
  try {
    user = await getCurrentUserFromCookies();
  } catch {
    user = null;
  }

  if (!user) {
    redirect("/login");
  }

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
