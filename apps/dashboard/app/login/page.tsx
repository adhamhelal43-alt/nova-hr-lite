"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginInput } from "@nova-hr-lite/shared";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  async function onSubmit(values: LoginInput) {
    setError("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      const payload = (await response.json()) as { error?: string };
      setError(payload.error ?? "Unable to sign in.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen bg-[#F5F7FB] lg:grid-cols-[1.1fr_0.9fr]">
      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-[32px] border border-[#E5E7EB] bg-white p-8 shadow-sm">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-xl font-black text-white">
              N
            </div>
            <div>
              <h1 className="text-2xl font-black text-[#0F2447]">NOVA HR Lite</h1>
              <p className="text-sm font-semibold text-[#667085]">HR dashboard login</p>
            </div>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <label className="block">
              <span className="text-sm font-black">Email</span>
              <input
                className="mt-2 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
                {...register("email")}
              />
              {errors.email ? <span className="text-xs font-bold text-red-600">{errors.email.message}</span> : null}
            </label>
            <label className="block">
              <span className="text-sm font-black">Password</span>
              <input
                className="mt-2 w-full rounded-2xl border border-[#E5E7EB] px-4 py-3 text-sm font-semibold"
                type="password"
                {...register("password")}
              />
              {errors.password ? (
                <span className="text-xs font-bold text-red-600">{errors.password.message}</span>
              ) : null}
            </label>
            {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p> : null}
            <button
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-5 py-4 text-sm font-black text-white"
              disabled={isSubmitting}
              type="submit"
            >
              Sign in
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
      <section className="hidden bg-[#0F2447] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-sm font-black text-[#38BDF8]">Original HR platform</p>
          <h2 className="mt-4 max-w-xl text-5xl font-black leading-tight">
            Simple employee operations without enterprise clutter.
          </h2>
          <p className="mt-5 max-w-lg text-lg font-semibold leading-8 text-blue-100">
            Manage attendance, leave, payroll, announcements, tasks, and people in a calmer dashboard.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["14 demo employees", "4 roles", "Arabic ready", "JWT + RBAC"].map((item) => (
            <div className="rounded-3xl bg-white/10 p-5 text-lg font-black" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
