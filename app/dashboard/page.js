"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import Loader from "@/components/ui/Loader";
import { dashboardHome } from "@/lib/utils";

// /dashboard sends each user to their own home
export default function DashboardIndex() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(dashboardHome(user.role));
  }, [user, router]);

  return <Loader full label="Opening your dashboard" />;
}
