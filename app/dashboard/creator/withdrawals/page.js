"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiDollarSign, FiClock, FiTrendingUp } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import EmptyState from "@/components/ui/EmptyState";
import { creditsToDollars, formatDate, formatNumber } from "@/lib/utils";

export default function Withdrawals() {
  const earnings = useApi("/creator/earnings");
  const history = useApi("/withdrawals/mine");
  const [form, setForm] = useState({ credits: "", payment_system: "", account_number: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (earnings.loading || !earnings.data) return <Loader label="Loading your earnings" />;
  const e = earnings.data;

  const credits = Number(form.credits) || 0;
  const tooMuch = credits > e.availableCredits;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!Number.isInteger(credits) || credits < e.minimumCredits) {
      return setError(`Withdraw at least ${e.minimumCredits} credits (whole numbers)`);
    }
    if (tooMuch) return setError("Insufficient credit");
    if (!form.payment_system) return setError("Choose a payment system");
    if (form.account_number.trim().length < 4) return setError("Enter your account number");

    setBusy(true);
    try {
      await api("/withdrawals", {
        method: "POST",
        body: {
          withdrawal_credit: credits,
          payment_system: form.payment_system,
          account_number: form.account_number,
        },
      });
      toast.success("Withdrawal requested. The admin will process it soon.");
      setForm({ credits: "", payment_system: "", account_number: "" });
      setError("");
      earnings.reload();
      history.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Withdrawals" text={`Turn raised credits into money: ${e.creditsPerDollar} credits = $1, from ${e.minimumCredits} credits.`} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Raised credits" value={formatNumber(e.raisedCredits)} icon={FiTrendingUp} note={`Worth $${e.raisedDollars}`} />
        <StatCard label="Waiting for payout" value={formatNumber(e.pendingCredits)} icon={FiClock} tone="marigold" note={`$${creditsToDollars(e.pendingCredits)} requested`} />
        <StatCard label="Available to withdraw" value={`$${e.availableDollars}`} icon={FiDollarSign} tone="ink" note={`${formatNumber(e.availableCredits)} credits`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Panel title="Withdrawal form">
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Credits to withdraw</span>
              <input
                type="number"
                min={e.minimumCredits}
                max={e.availableCredits}
                className={`input input-bordered w-full ${tooMuch ? "input-error" : ""}`}
                placeholder={`${e.minimumCredits} or more`}
                value={form.credits}
                onChange={(ev) => {
                  setForm({ ...form, credits: ev.target.value });
                  setError("");
                }}
              />
              <span className="mt-1 block text-xs text-ink/55">You can withdraw up to {formatNumber(e.availableCredits)} credits</span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Withdraw amount ($)</span>
              <input className="input input-bordered w-full bg-paper font-display" value={`$${creditsToDollars(credits)}`} readOnly tabIndex={-1} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Payment system</span>
              <select className="select select-bordered w-full" value={form.payment_system} onChange={(ev) => setForm({ ...form, payment_system: ev.target.value })}>
                <option value="">Choose a payment system</option>
                {e.paymentSystems.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Account number</span>
              <input className="input input-bordered w-full" placeholder="Wallet or account number" value={form.account_number} onChange={(ev) => setForm({ ...form, account_number: ev.target.value })} />
            </label>
            {error && <p className="text-sm text-clay">{error}</p>}
            {e.canWithdraw && !tooMuch ? (
              <button type="submit" className="btn btn-primary w-full" disabled={busy}>
                {busy && <span className="loading loading-spinner loading-xs" />}
                Withdraw
              </button>
            ) : (
              <p className="rounded-lg bg-clay/10 px-4 py-3 text-center text-sm font-semibold text-clay">Insufficient credit</p>
            )}
          </form>
        </Panel>

        <Panel title="Your requests" text="Pending requests are paid by an admin.">
          {history.loading ? (
            <Loader />
          ) : (
            <DataTable
              head={["Date", "Credits", "Amount", "Via", "Status"]}
              empty={!history.data?.length && <div className="p-5"><EmptyState title="No withdrawals yet" text={`Once you raise ${e.minimumCredits} credits you can request your first payout.`} /></div>}
            >
              {history.data?.map((w) => (
                <tr key={w._id}>
                  <td className="whitespace-nowrap">{formatDate(w.withdraw_date)}</td>
                  <td className="font-display">{formatNumber(w.withdrawal_credit)}</td>
                  <td className="font-semibold">${w.withdrawal_amount}</td>
                  <td>{w.payment_system}</td>
                  <td><StatusBadge status={w.status} /></td>
                </tr>
              ))}
            </DataTable>
          )}
        </Panel>
      </div>
    </>
  );
}
