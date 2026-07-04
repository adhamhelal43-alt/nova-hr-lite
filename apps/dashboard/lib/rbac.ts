import type { NextRequest } from "next/server";
import type { UserRole } from "@nova-hr-lite/shared";
import { getCurrentUserFromRequest } from "@/lib/auth";

const rank: Record<UserRole, number> = {
  EMPLOYEE: 1,
  MANAGER: 2,
  HR_ADMIN: 3,
  SUPER_ADMIN: 4
};

export function hasRole(userRole: UserRole, allowed: UserRole[]) {
  return allowed.some((role) => rank[userRole] >= rank[role]);
}

export async function requireRole(request: NextRequest, allowed: UserRole[]) {
  const user = await getCurrentUserFromRequest(request);
  if (!user) {
    return { ok: false as const, status: 401, message: "Sign in to continue." };
  }

  if (!hasRole(user.role, allowed)) {
    return { ok: false as const, status: 403, message: "You do not have permission for this action." };
  }

  return { ok: true as const, user };
}
