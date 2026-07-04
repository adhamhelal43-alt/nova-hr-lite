import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { getCurrentUserFromRequest } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const user = await getCurrentUserFromRequest(request);
  if (!user) {
    return fail("Sign in to continue.", 401);
  }

  const safeUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    status: user.status,
    preferredLanguage: user.preferredLanguage,
    employeeId: user.employeeId
  };
  return ok({ user: safeUser });
}
