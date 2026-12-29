"use client";

import { useState } from "react";
import Link from "next/link";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatDate, formatNumber } from "@/lib/utils";

const FILTERS = ["all", "pending", "approved", "rejected", "refunded"];

// row colour follows the status so it is easy to scan
const rowTone = {
  pending: "border-l-4 border-l-marigold",
  approved: "border-l-4 border-l-jade",
  rejected: "border-l-4 border-l-clay",
  refunded: "border-l-4 border-l-info",
};

export default function MyContributions() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const query = `/contributions/mine?page=${page}&limit=8${status !== "all" ? `&status=${status}` : ""}`;
  const { data, loading } = useApi(query);

  return (
    <>
      <PageHeader title="My contributions" text="Every contribution you made and where it stands." />

      <Panel
        title={data ? `${data.total} contributions` : "Contributions"}
        action={
          <div className="flex flex-wrap gap-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => {
                  setStatus(f);
                  setPage(1);
                }}
                className={`btn btn-xs capitalize ${status === f ? "btn-primary" : "btn-ghost"}`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      >
        {loading ? (
          <Loader />
        ) : (
          <DataTable
            head={["Campaign", "Amount", "Creator", "Message", "Date", "Status"]}
            empty={
              !data?.contributions.length && (
                <div className="p-5">
                  <EmptyState
                    title="No contributions here"
                    text="Back a campaign and track it from this page."
                    actionLabel="Explore campaigns"
                    actionHref="/dashboard/supporter/explore"
                  />
                </div>
              )
            }
          >
            {data?.contributions.map((item) => (
              <tr key={item._id} className={rowTone[item.status]}>
                <td className="min-w-52 font-semibold">
                  <Link href={`/campaigns/${item.campaign_id}`} className="hover:text-jade">{item.campaign_title}</Link>
                </td>
                <td className="font-display">{formatNumber(item.amount)}</td>
                <td className="whitespace-nowrap">{item.creator_name}</td>
                <td className="max-w-56 truncate text-ink/60">{item.message || "-"}</td>
                <td className="whitespace-nowrap">{formatDate(item.date)}</td>
                <td><StatusBadge status={item.status} /></td>
              </tr>
            ))}
          </DataTable>
        )}
        <div className="pb-4">
          <Pagination page={page} totalPages={data?.totalPages} onChange={setPage} />
        </div>
      </Panel>
    </>
  );
}
