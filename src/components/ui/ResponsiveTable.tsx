type Column<T> = {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
};

type ResponsiveTableProps<T> = {
  columns: Column<T>[];
  items: T[];
  cardTitle: (item: T) => string;
};

export function ResponsiveTable<T>({columns, items, cardTitle}: ResponsiveTableProps<T>) {
  return (
    <>
      <div className="hidden overflow-hidden border border-black/10 bg-pure-white shadow-[0_18px_40px_rgba(0,0,0,0.05)] md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-ink-black text-[11px] uppercase tracking-[0.12em] text-pure-white">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 font-semibold">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={cardTitle(item)} className="border-t border-black/10 odd:bg-bone/70">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-4 align-top text-graphite">
                    {column.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-3 md:hidden">
        {items.map((item) => (
          <article key={cardTitle(item)} className="field-panel p-4">
            <h3 className="text-lg font-black">{cardTitle(item)}</h3>
            <dl className="mt-3 grid gap-3">
              {columns.slice(1).map((column) => (
                <div key={column.key}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.075em] text-steel">
                    {column.header}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-graphite">{column.render(item)}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
