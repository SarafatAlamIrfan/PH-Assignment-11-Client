"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiExternalLink, FiSearch, FiTrash2 } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import useDebounce from "@/lib/useDebounce";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import EmptyState from "@/components/ui/EmptyState";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatDate, formatNumber } from "@/lib/utils";

const TABS = ["", "pending", "approved", "rejected", "suspended"];

export default function ManageCampaigns() {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(search);
  const query = `/admin/campaigns?page=${page}&limit=10${status ? `&status=${status}` : ""}${debounced ? `&search=${encodeURIComponent(debounced)}` : ""}`;
  const { data, loading, reload } = useApi(query);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  async function confirmDelete() {
    setBusy(true);
    try {
      const result = await api(`/admin/campaigns/${deleting._id}`, { method: "DELETE" });
      toast.success(`Campaign deleted${result.refunded ? `, ${result.refunded} contributions refunded` : ""}`);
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
      <PageHeader title="Manage campaigns" text="Every campaign on the platform. Deleting one refunds its supporters." />
      <Panel
        action={
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {TABS.map((t) => (
                <button key={t || "all"} onClick={() => { setStatus(t); setPage(1); }} className={`btn btn-xs capitalize ${status === t ? "btn-primary" : "btn-ghost"}`}>
                  {t || "all"}
                </button>
              ))}
            </div>
            <label className="input input-bordered input-sm flex items-center gap-2">
              <FiSearch className="text-ink/50" />
              <input type="search" placeholder="Title or creator" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
            </label>
          </div>
        }
      >
        {loading && !data ? (
          <Loader />
        ) : (
          <DataTable
            head={["Campaign", "Creator", "Raised / Goal", "Deadline", "Status", "Actions"]}
            empty={!data?.campaigns.length && <div className="p-5"><EmptyState title="No campaigns found" /></div>}
          >
            {data?.campaigns.map((c) => (
              <tr key={c._id}>
                <td className="min-w-60">
                  <span className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-11 w-16 shrink-0 rounded-md object-cover" />
                    <span>
                      <span className="block font-semibold">{c.title}</span>
                      <span className="text-xs text-ink/55">{c.category}</span>
                    </span>
                  </span>
                </td>
                <td className="whitespace-nowrap">{c.creator_name}</td>
                <td className="whitespace-nowrap"><span className="font-display">{formatNumber(c.amount_raised)}</span><span className="text-ink/55"> / {formatNumber(c.funding_goal)}</span></td>
                <td className="whitespace-nowrap">{formatDate(c.deadline)}</td>
                <td><StatusBadge status={c.status} /></td>
                <td>
                  <div className="flex gap-1">
                    <Link href={`/campaigns/${c._id}`} className="btn btn-ghost btn-xs" aria-label="View campaign"><FiExternalLink /></Link>
                    <button className="btn btn-ghost btn-xs text-clay" onClick={() => setDeleting(c)}><FiTrash2 /> Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
        <div className="pb-4">
          <Pagination page={page} totalPages={data?.totalPages} onChange={setPage} />
        </div>
      </Panel>

      <ConfirmModal
        open={!!deleting}
        danger
        busy={busy}
        title="Delete this campaign?"
        text={`"${deleting?.title}" will be removed from the database and every supporter refunded.`}
        confirmLabel="Delete campaign"
        onConfirm={confirmDelete}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
