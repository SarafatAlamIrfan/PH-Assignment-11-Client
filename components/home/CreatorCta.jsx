import Link from "next/link";

export default function CreatorCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-8 rounded-box bg-ink p-8 text-paper sm:p-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Have a project your area needs?
          </h2>
          <p className="mt-3 max-w-xl text-paper/70">
            Join as a creator, get 20 starter credits, and put your campaign in front of
            supporters who want to help. It takes about five minutes.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/register" className="btn border-marigold bg-marigold text-ink hover:bg-marigold/90">
            Become a creator
          </Link>
          <Link href="/campaigns" className="btn btn-outline border-paper/30 text-paper hover:bg-paper/10 hover:text-paper">
            Browse first
          </Link>
        </div>
      </div>
    </section>
  );
}
