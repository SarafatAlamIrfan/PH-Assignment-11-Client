import Link from "next/link";

// two overlapping circles - many hands, one goal
export function LogoMark({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0e7c5b" />
      <circle cx="16" cy="21" r="8" fill="#f4b23e" />
      <circle cx="24" cy="21" r="8" fill="none" stroke="#ffffff" strokeWidth="3" />
      <rect x="10" y="9" width="20" height="3" rx="1.5" fill="#ffffff" opacity="0.85" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Ekota home">
      <LogoMark />
      <span
        className={`font-display text-xl font-semibold ${light ? "text-white" : "text-ink"}`}
      >
        Ekota
      </span>
    </Link>
  );
}
