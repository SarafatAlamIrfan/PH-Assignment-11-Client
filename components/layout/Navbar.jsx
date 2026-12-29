"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";
import Logo from "./Logo";
import UserMenu from "./UserMenu";
import NotificationBell from "./NotificationBell";
import CreditBadge from "@/components/ui/CreditBadge";
import { GITHUB_CLIENT_REPO } from "@/lib/constants";
import { dashboardHome } from "@/lib/utils";

export default function Navbar() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
      pathname === href || pathname.startsWith(href + "/")
        ? "text-jade"
        : "text-ink/75 hover:text-ink"
    }`;

  const developerButton = (
    <a
      href={GITHUB_CLIENT_REPO}
      target="_blank"
      rel="noreferrer"
      className="btn btn-sm border-ink bg-ink text-white hover:bg-ink/90"
    >
      <FiGithub /> Join as Developer
    </a>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-mist/80 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        {/* desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {!loading && !user && (
            <Link href="/campaigns" className={linkClass("/campaigns")}>
              Explore Campaigns
            </Link>
          )}
          {user && (
            <Link href={dashboardHome(user.role)} className={linkClass("/dashboard")}>
              Dashboard
            </Link>
          )}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {loading ? (
            <span className="loading loading-dots loading-sm text-jade" />
          ) : user ? (
            <>
              <CreditBadge credits={user.credits} />
              <NotificationBell />
              <UserMenu />
              {developerButton}
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
              {developerButton}
            </>
          )}
        </div>

        {/* mobile */}
        <div className="flex items-center gap-1 md:hidden">
          {user && <NotificationBell />}
          {user && <UserMenu />}
          <button
            className="btn btn-ghost btn-sm btn-square"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-mist bg-white px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-3" onClick={() => setOpen(false)}>
            {user ? (
              <>
                <div className="px-3 py-2">
                  <CreditBadge credits={user.credits} />
                </div>
                <Link href={dashboardHome(user.role)} className={linkClass("/dashboard")}>
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link href="/campaigns" className={linkClass("/campaigns")}>
                  Explore Campaigns
                </Link>
                <Link href="/login" className={linkClass("/login")}>
                  Login
                </Link>
                <Link href="/register" className={linkClass("/register")}>
                  Register
                </Link>
              </>
            )}
            <div className="px-3 pt-2">{developerButton}</div>
          </div>
        </div>
      )}
    </header>
  );
}
