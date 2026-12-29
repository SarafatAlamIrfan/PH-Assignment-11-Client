import Link from "next/link";

export default function EmptyState({ title, text, actionLabel, actionHref, icon: Icon }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-box border border-dashed border-mist bg-paper/60 px-6 py-14 text-center">
      {Icon && <Icon className="mb-3 h-8 w-8 text-jade" />}
      <p className="font-semibold text-ink">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-ink/60">{text}</p>}
      {actionHref && (
        <Link href={actionHref} className="btn btn-primary btn-sm mt-5">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
