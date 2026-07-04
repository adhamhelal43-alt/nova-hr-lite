import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import type { User, UserRole } from "@nova-hr-lite/shared";
import { authCookieName } from "@/lib/auth-cookie";
import { getUserById } from "@/lib/data";

type TokenPayload = {
  sub: string;
  role: UserRole;
  email: string;
};

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is required. Copy .env.example to .env and set a long random secret.");
  }
  return secret;
}

export async function validatePassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}

export function signToken(user: User) {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      email: user.email
    },
    getJwtSecret(),
    { expiresIn: "8h" }
  );
}

export function verifyToken(token?: string | null) {
  if (!token) {
    return null;
  }

  try {
    return jwt.verify(token, getJwtSecret()) as TokenPayload;
  } catch {
    return null;
  }
}

export function getBearerToken(request: NextRequest) {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) {
    return header.slice("Bearer ".length);
  }

  return request.cookies.get(authCookieName)?.value ?? null;
}

export async function getCurrentUserFromCookies() {
  const token = (await cookies()).get(authCookieName)?.value;
  const payload = verifyToken(token);
  if (!payload) {
    return null;
  }

  return getUserById(payload.sub);
}

export async function getCurrentUserFromRequest(request: NextRequest) {
  const payload = verifyToken(getBearerToken(request));
  if (!payload) {
    return null;
  }

  return getUserById(payload.sub);
}

export function makeAuthCookie(token: string) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${authCookieName}=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 8}${secure}`;
}

export function clearAuthCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${authCookieName}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`;
}
