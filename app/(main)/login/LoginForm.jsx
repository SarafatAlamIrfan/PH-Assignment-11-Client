"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import GoogleButton from "@/components/forms/GoogleButton";
import { dashboardHome, safeRedirect } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  const { saveSession } = useAuth();
  const router = useRouter();
  const redirect = safeRedirect(useSearchParams().get("redirect"));

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!EMAIL_PATTERN.test(form.email)) next.email = "Enter a valid email address";
    if (!form.password) next.password = "Enter your password";
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const result = await api("/auth/login", { method: "POST", body: form });
      saveSession(result);
      toast.success(`Welcome back, ${result.user.name}`);
      router.push(redirect || dashboardHome(result.user.role));
    } catch (error) {
      // show the server message under the right field
      if (error.message.toLowerCase().includes("password")) setErrors({ password: error.message });
      else setErrors({ email: error.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Email</span>
          <input
            type="email"
            className={`input input-bordered w-full ${errors.email ? "input-error" : ""}`}
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
          />
          {errors.email && <span className="mt-1 block text-xs text-clay">{errors.email}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Password</span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className={`input input-bordered w-full pr-11 ${errors.password ? "input-error" : ""}`}
              placeholder="Your password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/50"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && <span className="mt-1 block text-xs text-clay">{errors.password}</span>}
        </label>

        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy && <span className="loading loading-spinner loading-xs" />}
          Log in
        </button>
      </form>

      <div className="divider my-6 text-xs text-ink/50">or</div>
      <GoogleButton redirectTo={redirect} text="signin_with" />

      <p className="mt-6 text-center text-sm text-ink/65">
        New to Ekota?{" "}
        <Link href="/register" className="font-semibold text-jade hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
