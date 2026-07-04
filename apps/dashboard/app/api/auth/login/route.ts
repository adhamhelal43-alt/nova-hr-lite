import { NextRequest } from "next/server";
import { loginSchema } from "@nova-hr-lite/shared";
import { fail, ok, parseJsonError } from "@/lib/api";
import { makeAuthCookie, signToken, validatePassword } from "@/lib/auth";
import { getUserByEmail } from "@/lib/data";

export async function POST(request: NextRequest) {
  try {
    const input = loginSchema.parse(await request.json());
    const user = await getUserByEmail(input.email);
    if (!user || !(await validatePassword(input.password, user.passwordHash))) {
      return fail("Invalid email or password.", 401);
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
    const token = signToken(safeUser);
    const response = ok({ token, user: safeUser });
    response.headers.set("Set-Cookie", makeAuthCookie(token));
    return response;
  } catch (error) {
    return fail(parseJsonError(error), 400);
  }
}
