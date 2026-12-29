import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
        <svg viewBox="0 0 200 120" className="w-64" aria-hidden="true">
          <rect x="20" y="70" width="160" height="12" rx="6" fill="#dde6df" />
          <rect x="20" y="70" width="40" height="12" rx="6" fill="#f4b23e" />
          <text x="100" y="52" textAnchor="middle" fontSize="44" fontFamily="var(--font-display)" fill="#14231c">404</text>
          <circle cx="170" cy="100" r="8" fill="#d9553b" />
        </svg>
        <h1 className="mt-6 font-display text-3xl font-semibold">This page is not funded yet</h1>
        <p className="mt-3 text-ink/65">The page you are looking for does not exist or was moved.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/campaigns" className="btn btn-outline">Explore campaigns</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
