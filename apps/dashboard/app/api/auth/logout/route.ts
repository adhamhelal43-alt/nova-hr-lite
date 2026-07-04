import { ok } from "@/lib/api";
import { clearAuthCookie } from "@/lib/auth";

export async function POST() {
  const response = ok({ ok: true });
  response.headers.set("Set-Cookie", clearAuthCookie());
  return response;
}
