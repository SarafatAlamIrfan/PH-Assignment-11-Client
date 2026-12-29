import { formatNumber, progressOf } from "@/lib/utils";

// the fill meter: raised credits against the goal
export default function ProgressMeter({ raised = 0, goal = 0, size = "md" }) {
  const percent = progressOf(raised, goal);
  const fullPercent = goal ? Math.round((raised / goal) * 100) : 0;

  return (
    <div>
      <div className={`meter ${size === "lg" ? "!h-4" : ""}`}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-2 flex items-baseline justify-between text-sm">
        <span>
          <span className="font-display font-semibold text-ink">{formatNumber(raised)}</span>
          <span className="text-ink/60"> of {formatNumber(goal)} credits</span>
        </span>
        <span className="font-semibold text-jade">{fullPercent}%</span>
      </div>
    </div>
  );
}
