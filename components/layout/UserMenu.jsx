"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiGrid, FiLogOut, FiUser } from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";
import Avatar from "@/components/ui/Avatar";
import { dashboardHome } from "@/lib/utils";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    toast.success("You are logged out");
    router.push("/");
  }

  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="btn btn-ghost btn-circle btn-sm" aria-label="Account menu">
        <Avatar src={user.photo} name={user.name} size="h-9 w-9" />
      </button>
      <div
        tabIndex={0}
        className="dropdown-content z-50 mt-3 w-60 rounded-box border border-mist bg-white p-2 shadow-xl"
      >
        <div className="border-b border-mist px-3 pb-3 pt-2">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-xs text-ink/60">{user.email}</p>
          <p className="mt-1 text-xs font-semibold capitalize text-jade">{user.role}</p>
        </div>
        <ul className="menu w-full p-0 pt-2">
          <li>
            <Link href={dashboardHome(user.role)}>
              <FiGrid /> Dashboard
            </Link>
          </li>
          <li>
            <Link href="/dashboard/profile">
              <FiUser /> Profile
            </Link>
          </li>
          <li>
            <button onClick={handleLogout} className="text-clay">
              <FiLogOut /> Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
