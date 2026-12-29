import { formatNumber } from "@/lib/utils";

// available credits pill used in the navbar and dashboard
export default function CreditBadge({ credits = 0, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-marigold/20 px-3 py-1 text-sm font-semibold text-ink ${className}`}
      title="Available credits"
    >
      <span className="inline-block h-2.5 w-2.5 rounded-full bg-marigold" />
      <span className="font-display text-[13px]">{formatNumber(credits)}</span>
      <span className="text-ink/70">credits</span>
    </span>
  );
}
