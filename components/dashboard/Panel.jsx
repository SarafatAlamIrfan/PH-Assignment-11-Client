// white card with a title for dashboard tables and charts
export default function Panel({ title, text, action, children, className = "" }) {
  return (
    <section className={`rounded-box border border-mist bg-white ${className}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mist px-5 py-4">
          <div>
            <h2 className="font-bold text-ink">{title}</h2>
            {text && <p className="text-sm text-ink/55">{text}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
