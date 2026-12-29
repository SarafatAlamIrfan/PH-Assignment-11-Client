"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiEdit2, FiExternalLink, FiTrash2 } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmModal from "@/components/ui/ConfirmModal";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { daysLeft, formatDate, formatNumber, progressOf } from "@/lib/utils";

export default function MyCampaigns() {
  const { data, loading, reload } = useApi("/campaigns/mine");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  async function saveEdit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await api(`/campaigns/${editing._id}`, {
        method: "PATCH",
        body: { title: editing.title, story: editing.story, reward_info: editing.reward_info },
      });
      toast.success("Campaign updated");
      setEditing(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete() {
    setBusy(true);
    try {
      const result = await api(`/campaigns/${deleting._id}`, { method: "DELETE" });
      toast.success(
        result.refunded ? `Campaign deleted and ${result.refunded} supporters refunded` : "Campaign deleted"
      );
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
      <PageHeader title="My campaigns" text="Sorted by deadline, latest first.">
        <Link href="/dashboard/creator/add-campaign" className="btn btn-primary btn-sm">Add new campaign</Link>
      </PageHeader>

      <Panel>
        {loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Campaign", "Category", "Raised / Goal", "Deadline", "Status", "Actions"]}
            empty={
              !data?.length && (
                <div className="p-5">
                  <EmptyState title="No campaigns yet" text="Start your first campaign and share it with supporters." actionLabel="Add new campaign" actionHref="/dashboard/creator/add-campaign" />
                </div>
              )
            }
          >
            {data?.map((c) => (
              <tr key={c._id}>
                <td className="min-w-60">
                  <span className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-11 w-16 shrink-0 rounded-md object-cover" />
                    <span className="font-semibold">{c.title}</span>
                  </span>
                </td>
                <td>{c.category}</td>
                <td className="min-w-40">
                  <span className="font-display text-sm">{formatNumber(c.amount_raised)}</span>
                  <span className="text-ink/55"> / {formatNumber(c.funding_goal)}</span>
                  <div className="meter mt-1.5 !h-1.5"><span style={{ width: `${progressOf(c.amount_raised, c.funding_goal)}%` }} /></div>
                </td>
                <td className="whitespace-nowrap">
                  {formatDate(c.deadline)}
                  <span className="block text-xs text-ink/50">{daysLeft(c.deadline)}</span>
                </td>
                <td><StatusBadge status={c.status} /></td>
                <td>
                  <div className="flex gap-1">
                    <Link href={`/campaigns/${c._id}`} className="btn btn-ghost btn-xs" aria-label="View campaign"><FiExternalLink /></Link>
                    <button className="btn btn-ghost btn-xs" onClick={() => setEditing({ ...c })}><FiEdit2 /> Update</button>
                    <button className="btn btn-ghost btn-xs text-clay" onClick={() => setDeleting(c)}><FiTrash2 /> Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>

      {editing && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <form className="modal-box max-w-xl" onSubmit={saveEdit}>
            <h3 className="text-lg font-bold">Update campaign</h3>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold">Title</span>
              <input className="input input-bordered w-full" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} required />
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-sm font-semibold">Story</span>
              <textarea className="textarea textarea-bordered w-full" rows={6} value={editing.story} onChange={(e) => setEditing({ ...editing, story: e.target.value })} required />
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-sm font-semibold">Reward info</span>
              <textarea className="textarea textarea-bordered w-full" rows={3} value={editing.reward_info} onChange={(e) => setEditing({ ...editing, reward_info: e.target.value })} required />
            </label>
            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy && <span className="loading loading-spinner loading-xs" />} Save changes
              </button>
            </div>
          </form>
          <button className="modal-backdrop" onClick={() => setEditing(null)} aria-label="Close" />
        </div>
      )}

      <ConfirmModal
        open={!!deleting}
        danger
        busy={busy}
        title="Delete this campaign?"
        text={`"${deleting?.title}" will be removed and every supporter gets their credits back. This cannot be undone.`}
        confirmLabel="Delete campaign"
        onConfirm={confirmDelete}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
