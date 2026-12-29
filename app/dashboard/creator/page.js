"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiActivity, FiCheck, FiClock, FiEye, FiLayers, FiTrendingUp, FiX } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import Avatar from "@/components/ui/Avatar";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { RaisedChart } from "@/components/dashboard/Charts";
import { formatDate, formatNumber } from "@/lib/utils";

export default function CreatorHome() {
  const stats = useApi("/creator/stats");
  const review = useApi("/creator/contributions?status=pending");
  const [viewing, setViewing] = useState(null);
  const [busyId, setBusyId] = useState(null);

  async function decide(item, status) {
    setBusyId(item._id);
    try {
      await api(`/contributions/${item._id}/status`, { method: "PATCH", body: { status } });
      toast.success(
        status === "approved"
          ? `${item.amount} credits added to ${item.campaign_title}`
          : `Rejected - ${item.amount} credits returned to ${item.supporter_name}`
      );
      setViewing(null);
      review.reload();
      stats.reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  }

  if (stats.loading || !stats.data) return <Loader label="Loading your dashboard" />;
  const s = stats.data;

  return (
    <>
      <PageHeader title="Creator home" text="Your campaigns at a glance.">
        <Link href="/dashboard/creator/add-campaign" className="btn btn-primary btn-sm">
          Add new campaign
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total campaigns" value={formatNumber(s.totalCampaigns)} icon={FiLayers} note="Everything you launched" />
        <StatCard label="Active campaigns" value={formatNumber(s.activeCampaigns)} icon={FiActivity} tone="marigold" note="Approved, deadline not passed" />
        <StatCard label="Total raised" value={formatNumber(s.totalRaised)} icon={FiTrendingUp} note="Credits across all campaigns" />
        <StatCard label="Waiting for review" value={formatNumber(s.pendingReview)} icon={FiClock} tone="clay" note="Contributions to approve" />
      </div>

      <Panel className="mt-6" title="Contributions to review" text="Approve to add the credits to your campaign, reject to refund the supporter.">
        {review.loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Supporter", "Campaign", "Amount", "Date", "Actions"]}
            empty={
              !review.data?.length && (
                <div className="p-5">
                  <EmptyState title="You are all caught up" text="New contributions to your campaigns will appear here." />
                </div>
              )
            }
          >
            {review.data?.map((item) => (
              <tr key={item._id}>
                <td className="whitespace-nowrap">
                  <span className="flex items-center gap-2">
                    <Avatar src={item.supporter_photo} name={item.supporter_name} size="h-8 w-8" />
                    {item.supporter_name}
                  </span>
                </td>
                <td className="min-w-48">{item.campaign_title}</td>
                <td className="font-display">{formatNumber(item.amount)}</td>
                <td className="whitespace-nowrap">{formatDate(item.date)}</td>
                <td>
                  <div className="flex gap-1.5">
                    <button className="btn btn-ghost btn-xs" onClick={() => setViewing(item)}>
                      <FiEye /> View
                    </button>
                    <button className="btn btn-primary btn-xs" disabled={busyId === item._id} onClick={() => decide(item, "approved")}>
                      <FiCheck /> Approve
                    </button>
                    <button className="btn btn-outline btn-error btn-xs" disabled={busyId === item._id} onClick={() => decide(item, "rejected")}>
                      <FiX /> Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>

      {s.chart.length > 0 && (
        <Panel className="mt-6" title="Raised against goal" text="Credits raised for each campaign.">
          <div className="p-4">
            <RaisedChart data={s.chart} />
          </div>
        </Panel>
      )}

      {viewing && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <div className="modal-box max-w-md">
            <h3 className="text-lg font-bold">Contribution details</h3>
            <div className="mt-4 flex items-center gap-3">
              <Avatar src={viewing.supporter_photo} name={viewing.supporter_name} size="h-11 w-11" />
              <div>
                <p className="font-semibold">{viewing.supporter_name}</p>
                <p className="text-sm text-ink/60">{viewing.supporter_email}</p>
              </div>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-ink/60">Campaign</dt><dd className="text-right font-semibold">{viewing.campaign_title}</dd></div>
              <div className="flex justify-between"><dt className="text-ink/60">Amount</dt><dd className="font-display font-semibold">{formatNumber(viewing.amount)} credits</dd></div>
              <div className="flex justify-between"><dt className="text-ink/60">Date</dt><dd>{formatDate(viewing.date)}</dd></div>
            </dl>
            <div className="mt-4 rounded-lg bg-paper p-3 text-sm">
              <p className="text-xs font-semibold text-ink/55">Message</p>
              <p className="mt-1">{viewing.message || "No message left."}</p>
            </div>
            <div className="modal-action">
              <button className="btn btn-ghost" onClick={() => setViewing(null)}>Close</button>
              <button className="btn btn-outline btn-error" disabled={busyId === viewing._id} onClick={() => decide(viewing, "rejected")}>Reject</button>
              <button className="btn btn-primary" disabled={busyId === viewing._id} onClick={() => decide(viewing, "approved")}>Approve</button>
            </div>
          </div>
          <button className="modal-backdrop" onClick={() => setViewing(null)} aria-label="Close" />
        </div>
      )}
    </>
  );
}
