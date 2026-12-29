"use client";

import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatDate, formatNumber } from "@/lib/utils";

// withdrawals the admin has paid
export default function CreatorPayments() {
  const { data, loading } = useApi("/withdrawals/mine");
  const paid = (data || []).filter((w) => w.status === "approved");
  const total = paid.reduce((sum, w) => sum + w.withdrawal_amount, 0);

  return (
    <>
      <PageHeader title="Payment history" text={`Withdrawals paid to you${paid.length ? ` - $${Math.round(total * 100) / 100} in total` : ""}.`} />
      <Panel>
        {loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Paid on", "Requested", "Credits", "Amount", "Payment system", "Account"]}
            empty={!paid.length && <div className="p-5"><EmptyState title="No payments yet" text="Paid withdrawals show up here." actionLabel="Request a withdrawal" actionHref="/dashboard/creator/withdrawals" /></div>}
          >
            {paid.map((w) => (
              <tr key={w._id}>
                <td className="whitespace-nowrap">{formatDate(w.paid_at)}</td>
                <td className="whitespace-nowrap text-ink/60">{formatDate(w.withdraw_date)}</td>
                <td className="font-display">{formatNumber(w.withdrawal_credit)}</td>
                <td className="font-semibold text-jade">${w.withdrawal_amount}</td>
                <td>{w.payment_system}</td>
                <td className="font-mono text-xs">{w.account_number}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>
    </>
  );
}
