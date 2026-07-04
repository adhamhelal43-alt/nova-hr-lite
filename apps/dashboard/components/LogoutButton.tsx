"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <button
      className="inline-flex items-center gap-2 rounded-2xl bg-[#0F2447] px-4 py-3 text-sm font-black text-white"
      onClick={() => void logout()}
      type="button"
    >
      <LogOut className="h-4 w-4" />
      Logout
    </button>
  );
}
