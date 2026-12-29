"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatDate, formatNumber } from "@/lib/utils";

export default function WithdrawalRequests() {
  const [tab, setTab] = useState("pending");
  const { data, loading, reload } = useApi(`/admin/withdrawals?status=${tab}`);
  const [busyId, setBusyId] = useState(null);

  async function markPaid(w) {
    setBusyId(w._id);
    try {
      await api(`/admin/withdrawals/${w._id}/approve`, { method: "PATCH" });
      toast.success(`$${w.withdrawal_amount} marked as paid to ${w.creator_name}`);
      reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <PageHeader title="Withdrawal requests" text="Pay the creator outside Ekota, then press Payment Success." />
      <Panel
        action={
          <div className="flex gap-1">
            {["pending", "approved"].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`btn btn-xs ${tab === t ? "btn-primary" : "btn-ghost"}`}>
                {t === "pending" ? "Pending" : "Paid"}
              </button>
            ))}
          </div>
        }
      >
        {loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Creator", "Credits", "Amount", "Payment system", "Account", "Requested", tab === "pending" ? "Action" : "Status"]}
            empty={!data?.length && <div className="p-5"><EmptyState title={tab === "pending" ? "No pending requests" : "No paid withdrawals yet"} /></div>}
          >
            {data?.map((w) => (
              <tr key={w._id}>
                <td className="whitespace-nowrap">
                  <span className="block font-semibold">{w.creator_name}</span>
                  <span className="text-xs text-ink/55">{w.creator_email}</span>
                </td>
                <td className="font-display">{formatNumber(w.withdrawal_credit)}</td>
                <td className="font-semibold">${w.withdrawal_amount}</td>
                <td>{w.payment_system}</td>
                <td className="font-mono text-xs">{w.account_number}</td>
                <td className="whitespace-nowrap">{formatDate(w.withdraw_date)}</td>
                <td>
                  {tab === "pending" ? (
                    <button className="btn btn-primary btn-xs" disabled={busyId === w._id} onClick={() => markPaid(w)}>
                      <FiCheckCircle /> Payment Success
                    </button>
                  ) : (
                    <StatusBadge status={w.status} />
                  )}
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>
    </>
  );
}
