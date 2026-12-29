import Link from "next/link";
import { LogoMark } from "@/components/layout/Logo";

// two-column frame for login and register
export default function AuthShell({ title, text, children, aside }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-16">
      <div className="hidden flex-col justify-between rounded-box bg-ink p-10 text-paper lg:flex">
        <Link href="/" aria-label="Ekota home">
          <LogoMark className="h-10 w-10" />
        </Link>
        <div>{aside}</div>
        <p className="text-sm text-paper/55">Ekota means unity. Small credits, shared wins.</p>
      </div>
      <div className="mx-auto w-full max-w-md lg:py-6">
        <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
        {text && <p className="mt-2 text-ink/60">{text}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
