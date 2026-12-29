export default function Loader({ label = "Loading", full = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${full ? "min-h-[60vh]" : "py-16"}`}
      role="status"
    >
      <span className="loading loading-spinner loading-md text-jade" />
      <span className="text-sm text-ink/60">{label}...</span>
    </div>
  );
}
