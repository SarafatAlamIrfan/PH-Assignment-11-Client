"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheck, FiEye, FiEyeOff, FiX } from "react-icons/fi";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import GoogleButton from "@/components/forms/GoogleButton";
import ImageUpload from "@/components/ui/ImageUpload";
import { dashboardHome } from "@/lib/utils";
import { SIGNUP_CREDITS } from "@/lib/constants";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRules = [
  { label: "At least 6 characters", test: (p) => p.length >= 6 },
  { label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "One lowercase letter", test: (p) => /[a-z]/.test(p) },
];

export default function RegisterForm() {
  const { saveSession } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    photo: "",
    password: "",
    role: "supporter",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name";
    if (!EMAIL_PATTERN.test(form.email)) next.email = "Enter a valid email address";
    if (!passwordRules.every((rule) => rule.test(form.password))) {
      next.password = "Password does not meet the rules below";
    }
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const result = await api("/auth/register", { method: "POST", body: form });
      saveSession(result);
      toast.success(`Account created. You got ${result.user.credits} free credits!`);
      router.push(dashboardHome(result.user.role));
    } catch (error) {
      if (error.status === 409 || error.message.toLowerCase().includes("email")) {
        setErrors({ email: error.message });
      } else {
        toast.error(error.message);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">I want to join as</span>
          <select
            className="select select-bordered w-full"
            value={form.role}
            onChange={(e) => update("role", e.target.value)}
          >
            <option value="supporter">Supporter - back campaigns ({SIGNUP_CREDITS.supporter} free credits)</option>
            <option value="creator">Creator - raise money ({SIGNUP_CREDITS.creator} free credits)</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Full name</span>
          <input
            className={`input input-bordered w-full ${errors.name ? "input-error" : ""}`}
            placeholder="Your name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            autoComplete="name"
          />
          {errors.name && <span className="mt-1 block text-xs text-clay">{errors.name}</span>}
        </label>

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

        <ImageUpload label="Profile picture" round value={form.photo} onChange={(url) => update("photo", url)} />

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Password</span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className={`input input-bordered w-full pr-11 ${errors.password ? "input-error" : ""}`}
              placeholder="Create a password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              autoComplete="new-password"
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
          <ul className="mt-2 space-y-1">
            {passwordRules.map((rule) => {
              const passed = rule.test(form.password);
              return (
                <li key={rule.label} className={`flex items-center gap-1.5 text-xs ${passed ? "text-jade" : "text-ink/55"}`}>
                  {passed ? <FiCheck /> : <FiX />} {rule.label}
                </li>
              );
            })}
          </ul>
          {errors.password && <span className="mt-1 block text-xs text-clay">{errors.password}</span>}
        </label>

        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy && <span className="loading loading-spinner loading-xs" />}
          Create account
        </button>
      </form>

      <div className="divider my-6 text-xs text-ink/50">or sign up as a {form.role} with</div>
      <GoogleButton role={form.role} text="signup_with" />

      <p className="mt-6 text-center text-sm text-ink/65">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-jade hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
