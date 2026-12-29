"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";
import Logo from "./Logo";
import { GITHUB_CLIENT_REPO } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
      pathname === href ? "text-jade" : "text-ink/75 hover:text-ink"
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
        <div className="hidden items-center gap-1 md:flex">
          <Link href="/campaigns" className={linkClass("/campaigns")}>
            Explore Campaigns
          </Link>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className="btn btn-ghost btn-sm">
            Login
          </Link>
          <Link href="/register" className="btn btn-primary btn-sm">
            Register
          </Link>
          {developerButton}
        </div>
        <button
          className="btn btn-ghost btn-sm btn-square md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-mist bg-white px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-3" onClick={() => setOpen(false)}>
            <Link href="/campaigns" className={linkClass("/campaigns")}>
              Explore Campaigns
            </Link>
            <Link href="/login" className={linkClass("/login")}>
              Login
            </Link>
            <Link href="/register" className={linkClass("/register")}>
              Register
            </Link>
            <div className="px-3 pt-2">{developerButton}</div>
          </div>
        </div>
      )}
    </header>
  );
}
