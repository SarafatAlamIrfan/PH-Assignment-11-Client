// responsive table wrapper: scrolls sideways on small screens
export default function DataTable({ head, children, empty }) {
  return (
    <div className="thin-scroll overflow-x-auto">
      <table className="table">
        <thead>
          <tr className="border-mist text-xs text-ink/55">
            {head.map((h) => (
              <th key={h} className="whitespace-nowrap font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_td]:align-middle [&_tr]:border-mist">{children}</tbody>
      </table>
      {empty}
    </div>
  );
}
