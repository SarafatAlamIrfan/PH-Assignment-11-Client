"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheck } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import { formatNumber } from "@/lib/utils";

const notes = {
  starter: "Enough to back a few small campaigns",
  builder: "Most supporters pick this one",
  champion: "Spread support across many projects",
  patron: "For people who fund their whole street",
};

function Packages() {
  const canceled = useSearchParams().get("canceled");
  const { data, loading } = useApi("/payments/packages");
  const [busy, setBusy] = useState(null);

  async function buy(pack) {
    setBusy(pack.id);
    try {
      const { url } = await api("/payments/checkout", { method: "POST", body: { packageId: pack.id } });
      window.location.assign(url);
    } catch (error) {
      toast.error(error.message);
      setBusy(null);
    }
  }

  if (loading || !data) return <Loader />;

  return (
    <>
      {canceled && (
        <p className="mb-5 rounded-lg bg-marigold/20 px-4 py-3 text-sm">
          Payment canceled. No money was taken - pick a package to try again.
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {data.map((pack) => {
          const popular = pack.id === "builder";
          return (
            <button
              key={pack.id}
              onClick={() => buy(pack)}
              disabled={!!busy}
              className={`group flex flex-col rounded-box border-2 bg-white p-6 text-left transition-all hover:-translate-y-0.5 hover:border-jade hover:shadow-lg disabled:opacity-60 ${popular ? "border-jade" : "border-mist"}`}
            >
              <span className="flex items-center justify-between">
                <span className="text-sm font-semibold text-ink/60">{pack.credits} credits</span>
                {popular && <span className="rounded-full bg-jade px-2 py-0.5 text-xs font-semibold text-white">Popular</span>}
              </span>
              <span className="mt-4 font-display text-4xl font-semibold text-ink">${pack.price}</span>
              <span className="mt-1 text-sm text-ink/55">{notes[pack.id]}</span>
              <span className="mt-5 space-y-1.5 text-sm text-ink/75">
                <span className="flex items-center gap-2"><FiCheck className="text-jade" /> {formatNumber(pack.credits)} credits added instantly</span>
                <span className="flex items-center gap-2"><FiCheck className="text-jade" /> Secure Stripe checkout</span>
              </span>
              <span className={`btn mt-6 w-full ${popular ? "btn-primary" : "btn-outline"}`}>
                {busy === pack.id && <span className="loading loading-spinner loading-xs" />}
                Buy for ${pack.price}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-ink/55">
        Payments are handled by Stripe in test mode. Card details never reach our servers.
      </p>
    </>
  );
}

export default function PurchaseCredit() {
  return (
    <>
      <PageHeader title="Purchase credits" text="Choose a package. Credits are added as soon as the payment goes through." />
      <Suspense fallback={<Loader />}>
        <Packages />
      </Suspense>
    </>
  );
}
