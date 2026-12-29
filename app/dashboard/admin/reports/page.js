"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiPauseCircle, FiTrash2, FiXCircle } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmModal from "@/components/ui/ConfirmModal";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatDate } from "@/lib/utils";

export default function Reports() {
  const [tab, setTab] = useState("open");
  const { data, loading, reload } = useApi(`/admin/reports${tab ? `?status=${tab}` : ""}`);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  async function suspend(report) {
    try {
      await api(`/admin/campaigns/${report.campaign_id}/status`, { method: "PATCH", body: { status: "suspended" } });
      toast.success(`"${report.campaign_title}" suspended`);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function dismiss(report) {
    try {
      await api(`/admin/reports/${report._id}/dismiss`, { method: "PATCH" });
      toast.success("Report dismissed");
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function confirmDelete() {
    setBusy(true);
    try {
      await api(`/admin/campaigns/${deleting.campaign_id}`, { method: "DELETE" });
      toast.success("Campaign deleted and supporters refunded");
      setDeleting(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Reports" text="Campaigns supporters flagged as suspicious or fraudulent." />
      <Panel
        action={
          <div className="flex flex-wrap gap-1">
            {[["open", "Open"], ["suspended", "Suspended"], ["deleted", "Deleted"], ["dismissed", "Dismissed"], ["", "All"]].map(([value, label]) => (
              <button key={label} onClick={() => setTab(value)} className={`btn btn-xs ${tab === value ? "btn-primary" : "btn-ghost"}`}>{label}</button>
            ))}
          </div>
        }
      >
        {loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Reporter", "Campaign", "Reason", "Date", "Status", "Actions"]}
            empty={!data?.length && <div className="p-5"><EmptyState title="No reports here" text="Good news - nothing to review." /></div>}
          >
            {data?.map((r) => (
              <tr key={r._id}>
                <td className="whitespace-nowrap">
                  <span className="block font-semibold">{r.reporter_name}</span>
                  <span className="text-xs text-ink/55">{r.reporter_email}</span>
                </td>
                <td className="min-w-48">
                  {r.campaign_status !== "deleted" ? (
                    <Link href={`/campaigns/${r.campaign_id}`} className="font-semibold hover:text-jade">{r.campaign_title}</Link>
                  ) : (
                    <span className="font-semibold text-ink/55">{r.campaign_title}</span>
                  )}
                  <span className="block text-xs text-ink/55">by {r.creator_name} - campaign {r.campaign_status}</span>
                </td>
                <td className="min-w-48">
                  <span className="block">{r.reason}</span>
                  {r.details && <span className="block text-xs text-ink/55">{r.details}</span>}
                </td>
                <td className="whitespace-nowrap">{formatDate(r.date)}</td>
                <td><StatusBadge status={r.status} /></td>
                <td>
                  {r.status === "open" ? (
                    <div className="flex gap-1">
                      <button className="btn btn-outline btn-xs" onClick={() => suspend(r)} disabled={r.campaign_status === "suspended"}><FiPauseCircle /> Suspend</button>
                      <button className="btn btn-ghost btn-xs text-clay" onClick={() => setDeleting(r)}><FiTrash2 /> Delete</button>
                      <button className="btn btn-ghost btn-xs" onClick={() => dismiss(r)}><FiXCircle /> Dismiss</button>
                    </div>
                  ) : (
                    <span className="text-xs text-ink/50">Closed</span>
                  )}
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>

      <ConfirmModal
        open={!!deleting}
        danger
        busy={busy}
        title="Delete the reported campaign?"
        text={`"${deleting?.campaign_title}" will be removed and all of its supporters refunded.`}
        confirmLabel="Delete campaign"
        onConfirm={confirmDelete}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
