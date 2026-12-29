const styles = {
  pending: "bg-marigold/25 text-ink",
  approved: "bg-jade/15 text-jade-dark",
  rejected: "bg-clay/15 text-clay",
  refunded: "bg-info/15 text-info",
  suspended: "bg-clay/15 text-clay",
  open: "bg-marigold/25 text-ink",
  dismissed: "bg-mist text-ink/70",
  deleted: "bg-mist text-ink/70",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${styles[status] || "bg-mist text-ink"}`}
    >
      {status}
    </span>
  );
}
