export default function StatCard({ label, value, note, icon: Icon, tone = "jade" }) {
  const tones = {
    jade: "bg-jade/10 text-jade",
    marigold: "bg-marigold/25 text-ink",
    clay: "bg-clay/10 text-clay",
    ink: "bg-ink text-paper",
  };
  return (
    <div className="rounded-box border border-mist bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-ink/65">{label}</p>
        {Icon && (
          <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tones[tone]}`}>
            <Icon className="h-[18px] w-[18px]" />
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-[28px] font-semibold leading-none text-ink">{value}</p>
      {note && <p className="mt-2 text-xs text-ink/55">{note}</p>}
    </div>
  );
}
