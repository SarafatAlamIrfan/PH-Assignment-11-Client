export default function SectionTitle({ title, text, align = "left", children }) {
  return (
    <div
      className={`mb-8 flex flex-col gap-4 sm:flex-row sm:items-end ${align === "center" ? "items-center text-center sm:justify-center" : "sm:justify-between"}`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-xl"}>
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
        {text && <p className="mt-2 text-ink/65">{text}</p>}
      </div>
      {children}
    </div>
  );
}
