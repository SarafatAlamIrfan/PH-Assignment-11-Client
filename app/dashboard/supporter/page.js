"use client";

import Link from "next/link";
import { FiCheckCircle, FiClock, FiHeart, FiLayers } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { useAuth } from "@/components/providers/AuthProvider";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import StatCard from "@/components/dashboard/StatCard";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import EmptyState from "@/components/ui/EmptyState";
import { formatDate, formatNumber } from "@/lib/utils";

export default function SupporterHome() {
  const { user } = useAuth();
  const { data, loading } = useApi("/supporter/stats");

  if (loading || !data) return <Loader label="Loading your dashboard" />;

  return (
    <>
      <PageHeader title={`Hello, ${user.name.split(" ")[0]}`} text="Here is how your support is doing.">
        <Link href="/dashboard/supporter/explore" className="btn btn-primary btn-sm">
          Find a campaign
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total contributions" value={formatNumber(data.totalContributions)} icon={FiHeart} note="Every contribution you made" />
        <StatCard label="Pending contributions" value={formatNumber(data.pending)} icon={FiClock} tone="marigold" note="Waiting for the creator" />
        <StatCard label="Total contributed" value={formatNumber(data.totalContributed)} icon={FiCheckCircle} note="Approved credits" />
        <StatCard label="Campaigns backed" value={formatNumber(data.campaignsBacked)} icon={FiLayers} tone="ink" note={`${formatNumber(user.credits)} credits left to give`} />
      </div>

      <Panel className="mt-6" title="Approved contributions" text="Contributions the creators have accepted.">
        <DataTable
          head={["Campaign", "Amount", "Creator", "Date", "Status"]}
          empty={
            !data.approved.length && (
              <div className="p-5">
                <EmptyState title="No approved contributions yet" text="Once a creator approves your contribution it shows up here." />
              </div>
            )
          }
        >
          {data.approved.map((item) => (
            <tr key={item._id}>
              <td className="min-w-52 font-semibold">
                <Link href={`/campaigns/${item.campaign_id}`} className="hover:text-jade">{item.campaign_title}</Link>
              </td>
              <td className="font-display">{formatNumber(item.amount)}</td>
              <td className="whitespace-nowrap">{item.creator_name}</td>
              <td className="whitespace-nowrap">{formatDate(item.date)}</td>
              <td><StatusBadge status={item.status} /></td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </>
  );
}
