"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import Loader from "@/components/ui/Loader";
import { formatNumber } from "@/lib/utils";

function Confirm() {
  const sessionId = useSearchParams().get("session_id");
  const { user, loading, setCredits } = useAuth();
  const [state, setState] = useState({ status: "loading" });
  const started = useRef(false);

  useEffect(() => {
    if (loading || started.current || !user || !sessionId) return;
    started.current = true;
    api("/payments/confirm", { method: "POST", body: { sessionId } })
      .then((result) => {
        setCredits(result.credits);
        setState({ status: "done", payment: result.payment, credits: result.credits });
      })
      .catch((error) => setState({ status: "error", message: error.message }));
  }, [loading, user, sessionId, setCredits]);

  const missing = !loading && (!user || !sessionId);
  if (!missing && state.status === "loading") return <Loader full label="Confirming your payment" />;

  if (missing || state.status === "error") {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <FiAlertCircle className="mx-auto h-12 w-12 text-clay" />
        <h1 className="mt-4 font-display text-2xl font-semibold">Payment not confirmed</h1>
        <p className="mt-2 text-ink/65">{missing ? "We could not find this payment." : state.message}</p>
        <Link href="/dashboard/supporter/purchase" className="btn btn-primary mt-6">Back to packages</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <FiCheckCircle className="mx-auto h-14 w-14 text-jade" />
      <h1 className="mt-4 font-display text-3xl font-semibold">Payment successful</h1>
      <p className="mt-3 text-ink/70">
        {formatNumber(state.payment.credits)} credits were added for ${state.payment.amount}. You now have{" "}
        <span className="font-semibold text-ink">{formatNumber(state.credits)} credits</span>.
      </p>
      <p className="mt-2 break-all font-mono text-xs text-ink/50">Transaction: {state.payment.transaction_id}</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/dashboard/supporter/explore" className="btn btn-primary">Back a campaign</Link>
        <Link href="/dashboard/supporter/payments" className="btn btn-outline">Payment history</Link>
      </div>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={<Loader full />}>
      <Confirm />
    </Suspense>
  );
}
