import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { authCookieName } from "@/lib/auth-cookie";

export function proxy(request: NextRequest) {
  const hasToken = Boolean(request.cookies.get(authCookieName)?.value);
  if (request.nextUrl.pathname.startsWith("/dashboard") && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"]
};
