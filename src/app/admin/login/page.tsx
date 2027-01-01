"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/lib/validation/schemas";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { WezturnLogo } from "@/components/ui/WezturnLogo";

export default function AdminLoginPage() {
  const { user, isAdmin, loading, authError, signIn } = useAdminAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (!loading && user && isAdmin) {
      router.replace("/admin/dashboard");
    }
  }, [loading, user, isAdmin, router]);

  const onSubmit = async (data: LoginFormValues) => {
    const ok = await signIn(data.email, data.password);
    if (ok) {
      router.replace("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] text-slate-900 p-4">
      <div className="w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 space-y-6">
          <div className="space-y-2 text-center">
            <div className="flex justify-center pb-1">
              <WezturnLogo darkSurface={false} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Admin Console
            </h1>
            <p className="text-xs text-slate-500">
              Authorized administrators only. Public registration is disabled.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                placeholder="admin@wezturn.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                {...register("password")}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>
              )}
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              <span>{isSubmitting ? "Authenticating..." : "Sign In"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
