"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { formatNumber } from "@/lib/utils";

// contribution box on the campaign details page
export default function ContributeForm({ campaign, open, onDone }) {
  const { user, loading, setCredits } = useAuth();
  const pathname = usePathname();
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <div className="skeleton h-40 w-full" />;

  if (!open) {
    return (
      <p className="rounded-lg bg-paper p-4 text-sm text-ink/70">
        This campaign is no longer accepting contributions.
      </p>
    );
  }

  if (!user) {
    return (
      <div className="rounded-lg bg-paper p-4 text-sm">
        <p className="text-ink/70">Log in as a supporter to contribute credits.</p>
        <Link href={`/login?redirect=${encodeURIComponent(pathname)}`} className="btn btn-primary btn-sm mt-3 w-full">
          Log in to contribute
        </Link>
      </div>
    );
  }

  if (user.role !== "supporter") {
    return (
      <p className="rounded-lg bg-paper p-4 text-sm text-ink/70">
        Only supporter accounts can contribute. You are logged in as {user.role === "admin" ? "an admin" : "a creator"}.
      </p>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const value = Number(amount);
    if (!Number.isInteger(value) || value < campaign.minimum_contribution) {
      return setError(`Enter at least ${campaign.minimum_contribution} credits (whole numbers only)`);
    }
    if (value > user.credits) {
      return setError("You do not have enough credits. Buy more from your dashboard.");
    }

    setBusy(true);
    try {
      const result = await api("/contributions", {
        method: "POST",
        body: { campaign_id: campaign._id, amount: value, message },
      });
      setCredits(result.credits);
      setAmount("");
      setMessage("");
      toast.success("Contribution sent! The creator will review it soon.");
      onDone?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const notEnough = user.credits < campaign.minimum_contribution;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-ink/65">Your credits</span>
        <span className="font-display font-semibold">{formatNumber(user.credits)}</span>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Contribution amount</span>
        <input
          type="number"
          min={campaign.minimum_contribution}
          step="1"
          className={`input input-bordered w-full ${error ? "input-error" : ""}`}
          placeholder={`Minimum ${campaign.minimum_contribution} credits`}
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setError("");
          }}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Message to the creator (optional)</span>
        <textarea
          className="textarea textarea-bordered w-full"
          rows={2}
          maxLength={500}
          placeholder="A few words of encouragement"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      {error && <p className="text-xs text-clay">{error}</p>}
      {notEnough ? (
        <Link href="/dashboard/supporter/purchase" className="btn btn-accent w-full">
          Buy credits to contribute
        </Link>
      ) : (
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy && <span className="loading loading-spinner loading-xs" />}
          Contribute credits
        </button>
      )}
      <p className="text-xs text-ink/55">
        Credits leave your balance now. If the creator rejects your contribution, they come back to you.
      </p>
    </form>
  );
}
