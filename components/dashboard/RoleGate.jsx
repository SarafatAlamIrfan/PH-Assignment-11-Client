"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers/AuthProvider";
import { dashboardHome } from "@/lib/utils";

// show the page only to the given role
export default function RoleGate({ role, children }) {
  const { user } = useAuth();
  if (!user) return null;

  if (user.role !== role) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">This page is not for your role</h1>
        <p className="mt-2 text-ink/65">
          You are logged in as {user.role}. Head back to your own dashboard.
        </p>
        <Link href={dashboardHome(user.role)} className="btn btn-primary mt-6">
          Go to my dashboard
        </Link>
      </div>
    );
  }
  return children;
}
