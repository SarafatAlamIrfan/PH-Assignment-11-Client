"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiCheck, FiCreditCard, FiDollarSign, FiExternalLink, FiPenTool, FiUsers, FiX } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { CategoryChart, RevenueChart } from "@/components/dashboard/Charts";
import { formatDate, formatNumber } from "@/lib/utils";

export default function AdminHome() {
  const stats = useApi("/admin/stats");
  const pending = useApi("/admin/campaigns?status=pending&limit=50");
  const [busyId, setBusyId] = useState(null);

  async function decide(campaign, status) {
    setBusyId(campaign._id);
    try {
      await api(`/admin/campaigns/${campaign._id}/status`, { method: "PATCH", body: { status } });
      toast.success(status === "approved" ? `"${campaign.title}" is now live` : `"${campaign.title}" was rejected`);
      pending.reload();
      stats.reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  }

  if (stats.loading || !stats.data) return <Loader label="Loading platform numbers" />;
  const s = stats.data;

  return (
    <>
      <PageHeader title="Admin home" text="Everything happening on Ekota today." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total supporters" value={formatNumber(s.supporters)} icon={FiUsers} />
        <StatCard label="Total creators" value={formatNumber(s.creators)} icon={FiPenTool} tone="marigold" />
        <StatCard label="Available credits" value={formatNumber(s.totalCredits)} icon={FiCreditCard} note="Sum of every user's credits" />
        <StatCard label="Payments processed" value={`$${formatNumber(s.paymentsAmount)}`} icon={FiDollarSign} tone="ink" note={`${s.paymentsCount} credit purchases`} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <Link href="/dashboard/admin/withdrawals" className="rounded-full bg-white px-3 py-1.5 font-semibold ring-1 ring-mist hover:ring-jade">
          {s.pendingWithdrawals} withdrawal requests waiting
        </Link>
        <Link href="/dashboard/admin/reports" className="rounded-full bg-white px-3 py-1.5 font-semibold ring-1 ring-mist hover:ring-jade">
          {s.openReports} open reports
        </Link>
      </div>

      <Panel className="mt-6" title="Campaign approvals" text="New campaigns stay hidden from supporters until you approve them.">
        {pending.loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Campaign", "Creator", "Category", "Goal", "Deadline", "Actions"]}
            empty={!pending.data?.campaigns.length && <div className="p-5"><EmptyState title="Nothing to review" text="New campaigns from creators will appear here." /></div>}
          >
            {pending.data?.campaigns.map((c) => (
              <tr key={c._id}>
                <td className="min-w-60">
                  <span className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-11 w-16 shrink-0 rounded-md object-cover" />
                    <span className="font-semibold">{c.title}</span>
                  </span>
                </td>
                <td className="whitespace-nowrap">{c.creator_name}</td>
                <td>{c.category}</td>
                <td className="font-display">{formatNumber(c.funding_goal)}</td>
                <td className="whitespace-nowrap">{formatDate(c.deadline)}</td>
                <td>
                  <div className="flex gap-1.5">
                    <Link href={`/campaigns/${c._id}`} className="btn btn-ghost btn-xs" aria-label="Preview campaign"><FiExternalLink /></Link>
                    <button className="btn btn-primary btn-xs" disabled={busyId === c._id} onClick={() => decide(c, "approved")}><FiCheck /> Approve</button>
                    <button className="btn btn-outline btn-error btn-xs" disabled={busyId === c._id} onClick={() => decide(c, "rejected")}><FiX /> Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Payments by month" text="Credit purchases in the last six months.">
          <div className="p-4"><RevenueChart data={s.revenue} /></div>
        </Panel>
        <Panel title="Credits raised by category" text="Approved campaigns only.">
          <div className="p-4">
            {s.byCategory.length ? <CategoryChart data={s.byCategory} /> : <p className="py-16 text-center text-sm text-ink/55">No approved campaigns yet.</p>}
          </div>
        </Panel>
      </div>
    </>
  );
}
