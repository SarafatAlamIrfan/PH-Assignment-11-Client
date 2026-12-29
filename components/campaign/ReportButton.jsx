"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiFlag } from "react-icons/fi";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";

const REASONS = [
  "Looks like a scam",
  "Misleading information",
  "Creator is not who they claim",
  "Inappropriate content",
  "Other",
];

// supporters can report a suspicious campaign once
export default function ReportButton({ campaignId }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [reported, setReported] = useState(false);
  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  const isSupporter = user?.role === "supporter";

  useEffect(() => {
    if (!isSupporter) return;
    api(`/reports/check/${campaignId}`)
      .then((d) => setReported(d.reported))
      .catch(() => {});
  }, [campaignId, isSupporter]);

  if (!isSupporter) return null;

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await api("/reports", { method: "POST", body: { campaign_id: campaignId, reason, details } });
      setReported(true);
      setOpen(false);
      toast.success("Thanks. Our admin team will look into this campaign.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center gap-1.5 text-sm text-ink/60 hover:text-clay disabled:cursor-default disabled:hover:text-ink/60"
        onClick={() => setOpen(true)}
        disabled={reported}
      >
        <FiFlag /> {reported ? "You reported this campaign" : "Report this campaign"}
      </button>

      {open && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <form className="modal-box max-w-md" onSubmit={submit}>
            <h3 className="text-lg font-bold">Report this campaign</h3>
            <p className="mt-1 text-sm text-ink/65">
              Tell us what looks wrong. Reports are private and reviewed by an admin.
            </p>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold">Reason</span>
              <select className="select select-bordered w-full" value={reason} onChange={(e) => setReason(e.target.value)}>
                {REASONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-sm font-semibold">Details (optional)</span>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={3}
                maxLength={500}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </label>
            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-error" disabled={busy}>
                {busy && <span className="loading loading-spinner loading-xs" />}
                Send report
              </button>
            </div>
          </form>
          <button className="modal-backdrop" onClick={() => setOpen(false)} aria-label="Close" />
        </div>
      )}
    </>
  );
}
