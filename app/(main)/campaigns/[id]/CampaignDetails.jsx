"use client";

import Link from "next/link";
import { FiArrowLeft, FiCalendar, FiGift, FiTarget, FiUsers } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { useAuth } from "@/components/providers/AuthProvider";
import Loader from "@/components/ui/Loader";
import Avatar from "@/components/ui/Avatar";
import StatusBadge from "@/components/ui/StatusBadge";
import ProgressMeter from "@/components/ui/ProgressMeter";
import ContributeForm from "@/components/campaign/ContributeForm";
import ReportButton from "@/components/campaign/ReportButton";
import { daysLeft, formatDate, formatNumber, timeAgo } from "@/lib/utils";

export default function CampaignDetails({ id }) {
  const { loading: authLoading } = useAuth();
  // wait for the token so creators and admins can preview pending campaigns
  const { data: campaign, loading, error, reload } = useApi(`/campaigns/${id}`, {
    enabled: !authLoading,
  });

  if (authLoading || loading) return <Loader full label="Loading campaign" />;

  if (error || !campaign) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold">Campaign not found</h1>
        <p className="mt-2 text-ink/65">It may have ended, been removed or is still waiting for approval.</p>
        <Link href="/campaigns" className="btn btn-primary mt-6">Explore campaigns</Link>
      </div>
    );
  }

  const left = daysLeft(campaign.deadline);
  const open = campaign.status === "approved" && left !== "Ended";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link href="/campaigns" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/65 hover:text-jade">
        <FiArrowLeft /> All campaigns
      </Link>

      {campaign.status !== "approved" && (
        <div className="mt-4 rounded-lg bg-marigold/20 px-4 py-3 text-sm">
          Preview only - this campaign is <StatusBadge status={campaign.status} /> and hidden from supporters.
        </div>
      )}

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <span className="rounded-full bg-jade/10 px-3 py-1 text-sm font-semibold text-jade">{campaign.category}</span>
          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {campaign.title}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <Avatar src={campaign.creator_photo} name={campaign.creator_name} />
            <div className="text-sm">
              <p className="font-semibold">{campaign.creator_name}</p>
              <p className="text-ink/55">Started {formatDate(campaign.created_at)}</p>
            </div>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={campaign.image}
            alt={campaign.title}
            className="mt-6 aspect-[16/9] w-full rounded-box object-cover"
          />

          <h2 className="mt-10 text-xl font-bold">The story</h2>
          <div className="mt-3 whitespace-pre-line leading-relaxed text-ink/80">{campaign.story}</div>

          <div className="mt-8 rounded-box border border-marigold/50 bg-marigold/10 p-5">
            <p className="flex items-center gap-2 font-bold"><FiGift className="text-jade" /> What supporters receive</p>
            <p className="mt-2 text-ink/80">{campaign.reward_info}</p>
          </div>

          <div className="mt-8">
            <ReportButton campaignId={campaign._id} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-box border border-mist bg-white p-5">
            <ProgressMeter raised={campaign.amount_raised} goal={campaign.funding_goal} size="lg" />
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {[
                [FiUsers, "Supporters", formatNumber(campaign.supporterCount)],
                [FiCalendar, "Deadline", formatDate(campaign.deadline)],
                [FiTarget, "Goal", `${formatNumber(campaign.funding_goal)} credits`],
                [FiGift, "Minimum", `${campaign.minimum_contribution} credits`],
              ].map(([Icon, label, value]) => (
                <div key={label} className="rounded-lg bg-paper p-3">
                  <dt className="flex items-center gap-1.5 text-xs text-ink/55"><Icon /> {label}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className={`mt-4 text-sm font-semibold ${left === "Ended" || left === "Last day" ? "text-clay" : "text-jade"}`}>
              {left}
            </p>
            <div className="mt-4 border-t border-mist pt-4">
              <ContributeForm campaign={campaign} open={open} onDone={reload} />
            </div>
          </div>

          <div className="mt-5 rounded-box border border-mist bg-white p-5">
            <p className="font-bold">Recent supporters</p>
            {campaign.supporters?.length ? (
              <ul className="mt-3 space-y-3">
                {campaign.supporters.map((s) => (
                  <li key={s._id} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Avatar name={s.supporter_name} size="h-8 w-8" />
                      {s.supporter_name}
                    </span>
                    <span className="text-right">
                      <span className="font-semibold">{s.amount}</span>
                      <span className="block text-xs text-ink/50">{timeAgo(s.date)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-ink/60">Be the first to back this campaign.</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
