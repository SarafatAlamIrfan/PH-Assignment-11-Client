"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiLogOut, FiMenu, FiUser, FiX, FiArrowLeft } from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";
import Logo from "@/components/layout/Logo";
import NotificationBell from "@/components/layout/NotificationBell";
import Avatar from "@/components/ui/Avatar";
import CreditBadge from "@/components/ui/CreditBadge";
import Loader from "@/components/ui/Loader";
import { dashboardNav } from "@/lib/dashboard-nav";

// private layout: waits for the saved token to be checked before deciding
// so reloading a dashboard page never sends a logged-in user to /login
export default function DashboardShell({ children }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) return <Loader full label="Checking your account" />;

  const links = dashboardNav[user.role] || [];
  const isActive = (href) =>
    pathname === href || (href.split("/").length > 3 && pathname.startsWith(href));

  function handleLogout() {
    logout();
    toast.success("You are logged out");
    router.push("/");
  }

  const sidebar = (
    <nav className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-paper/10 px-5">
        <Logo light />
        <button className="btn btn-ghost btn-sm btn-square text-paper lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <FiX className="h-5 w-5" />
        </button>
      </div>
      <ul className="flex-1 space-y-1 px-3 py-5" onClick={() => setMenuOpen(false)}>
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                isActive(href) ? "bg-marigold text-ink" : "text-paper/75 hover:bg-paper/10 hover:text-paper"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" /> {label}
            </Link>
          </li>
        ))}
        <li className="pt-3">
          <Link
            href="/dashboard/profile"
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
              pathname === "/dashboard/profile" ? "bg-marigold text-ink" : "text-paper/75 hover:bg-paper/10 hover:text-paper"
            }`}
          >
            <FiUser className="h-[18px] w-[18px]" /> Profile
          </Link>
        </li>
      </ul>
      <div className="space-y-1 border-t border-paper/10 p-3" onClick={() => setMenuOpen(false)}>
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-paper/75 hover:bg-paper/10 hover:text-paper">
          <FiArrowLeft /> Back to website
        </Link>
        <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-paper/75 hover:bg-paper/10 hover:text-paper">
          <FiLogOut /> Logout
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-paper lg:pl-64">
      {/* sidebar: fixed on desktop, drawer on mobile */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-ink lg:block">{sidebar}</aside>
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-ink/50" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
          <aside className="relative h-full w-72 max-w-[85vw] bg-ink">{sidebar}</aside>
        </div>
      )}

      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-mist bg-white px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost btn-sm btn-square lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <FiMenu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block lg:hidden">
              <Logo />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <CreditBadge credits={user.credits} />
            <NotificationBell />
            <div className="flex items-center gap-2 border-l border-mist pl-2 sm:pl-3">
              <Avatar src={user.photo} name={user.name} />
              <div className="hidden leading-tight sm:block">
                <p className="text-xs font-semibold capitalize text-jade">{user.role}</p>
                <p className="max-w-36 truncate text-sm font-semibold">{user.name}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>

        <footer className="border-t border-mist bg-white px-6 py-4 text-center text-xs text-ink/55">
          &copy; {new Date().getFullYear()} Ekota dashboard. Need help? Write to support@ekota.app
        </footer>
      </div>
    </div>
  );
}
