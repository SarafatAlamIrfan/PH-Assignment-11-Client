"use client";

import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatDate, formatNumber } from "@/lib/utils";

export default function SupporterPayments() {
  const { data, loading } = useApi("/payments/mine");

  return (
    <>
      <PageHeader title="Payment history" text="Every credit package you bought." />
      <Panel>
        {loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Date", "Credits", "Amount", "Transaction ID"]}
            empty={
              !data?.length && (
                <div className="p-5">
                  <EmptyState
                    title="No payments yet"
                    text="Buy a credit package to support more campaigns."
                    actionLabel="Purchase credits"
                    actionHref="/dashboard/supporter/purchase"
                  />
                </div>
              )
            }
          >
            {data?.map((p) => (
              <tr key={p._id}>
                <td className="whitespace-nowrap">{formatDate(p.date)}</td>
                <td className="font-display">+{formatNumber(p.credits)}</td>
                <td className="font-semibold">${p.amount}</td>
                <td className="max-w-56 truncate font-mono text-xs text-ink/60">{p.transaction_id}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>
    </>
  );
}
