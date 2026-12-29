"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import PageHeader from "@/components/ui/PageHeader";
import Avatar from "@/components/ui/Avatar";
import ImageUpload from "@/components/ui/ImageUpload";
import CreditBadge from "@/components/ui/CreditBadge";
import { formatDate, formatNumber } from "@/lib/utils";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [photo, setPhoto] = useState(user.photo || "");
  const [busy, setBusy] = useState(false);

  async function save(event) {
    event.preventDefault();
    if (!name.trim()) return toast.error("Name cannot be empty");
    setBusy(true);
    try {
      const updated = await api("/auth/me", { method: "PATCH", body: { name, photo } });
      setUser(updated);
      toast.success("Profile saved");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="My profile" text="How other people see you on Ekota." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-box border border-mist bg-white p-6 text-center">
          <div className="flex justify-center">
            <Avatar src={user.photo} name={user.name} size="h-24 w-24" textSize="text-2xl" />
          </div>
          <p className="mt-4 text-lg font-bold">{user.name}</p>
          <p className="text-sm text-ink/60">{user.email}</p>
          <p className="mt-2 text-sm font-semibold capitalize text-jade">{user.role}</p>
          <div className="mt-4"><CreditBadge credits={user.credits} /></div>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-left text-sm">
            <div className="rounded-lg bg-paper p-3">
              <dt className="text-xs text-ink/55">Member since</dt>
              <dd className="font-semibold">{formatDate(user.created_at)}</dd>
            </div>
            <div className="rounded-lg bg-paper p-3">
              <dt className="text-xs text-ink/55">{user.role === "creator" ? "Raised credits" : "Sign in method"}</dt>
              <dd className="font-semibold capitalize">
                {user.role === "creator" ? formatNumber(user.raised_credits) : user.provider === "google" ? "Google" : "Email"}
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={save} className="space-y-4 rounded-box border border-mist bg-white p-6">
          <h2 className="font-bold">Edit profile</h2>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Full name</span>
            <input className="input input-bordered w-full" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Email</span>
            <input className="input input-bordered w-full bg-paper" value={user.email} readOnly />
          </label>
          <ImageUpload label="Profile picture" round value={photo} onChange={setPhoto} />
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy && <span className="loading loading-spinner loading-xs" />}
            Save changes
          </button>
        </form>
      </div>
    </>
  );
}
