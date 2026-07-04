import { redirect } from "next/navigation";
import type { UserRole } from "@nova-hr-lite/shared";
import { getCurrentUserFromCookies } from "@/lib/auth";
import { hasRole } from "@/lib/rbac";

export async function requireDashboardRole(allowed: UserRole[]) {
  const user = await getCurrentUserFromCookies();

  if (!user) {
    redirect("/login");
  }

  if (!hasRole(user.role, allowed)) {
    redirect("/dashboard/unauthorized");
  }

  return user;
}
