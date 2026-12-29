import Link from "next/link";
import { FiClock } from "react-icons/fi";
import ProgressMeter from "@/components/ui/ProgressMeter";
import { daysLeft } from "@/lib/utils";

// campaign card for explore, home and dashboard grids
export default function CampaignCard({ campaign, compact = false }) {
  const left = daysLeft(campaign.deadline);

  return (
    <article className="group flex flex-col overflow-hidden rounded-box border border-mist bg-white transition-shadow hover:shadow-lg">
      <Link href={`/campaigns/${campaign._id}`} className="relative block aspect-[16/10] overflow-hidden bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={campaign.image}
          alt={campaign.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">
          {campaign.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-ink">
          <Link href={`/campaigns/${campaign._id}`} className="hover:text-jade">
            {campaign.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink/60">by {campaign.creator_name}</p>

        <div className="mt-4">
          <ProgressMeter raised={campaign.amount_raised} goal={campaign.funding_goal} />
        </div>

        {!compact && (
          <div className="mt-4 flex items-center justify-between border-t border-mist pt-3 text-sm">
            <span
              className={`inline-flex items-center gap-1.5 ${left === "Ended" || left === "Last day" ? "text-clay" : "text-ink/70"}`}
            >
              <FiClock /> {left}
            </span>
            <Link href={`/campaigns/${campaign._id}`} className="btn btn-primary btn-sm">
              View Details
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
