export default function Table({ columns, rows, actions, emptyMessage = 'Belum ada data.', className = '' }) {
  const colSpan = columns.length + 1 + (actions ? 1 : 0);

  return (
    <table className={`w-full text-center ${className}`}>
      <thead className="border-b mb-3">
        <tr>
          <th className="pb-3">No</th>
          {columns.map((col) => (
            <th key={col.key} className="pb-3 px-2">
              {col.header}
            </th>
          ))}
          {actions && <th className="pb-3 px-2">Action</th>}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr>
            <td colSpan={colSpan} className="py-6 text-gray-500">
              {emptyMessage}
            </td>
          </tr>
        )}
        {rows.map((row, index) => (
          <tr className="[&:not(:last-child)]:border-b" key={row.id ?? index}>
            <td className="py-3">{index + 1}</td>
            {columns.map((col) => (
              <td key={col.key} className={`py-3 px-2 ${col.className ?? ''}`}>
                {col.render ? col.render(row, index) : (row[col.key] ?? '-')}
              </td>
            ))}
            {actions && <td className="py-3 px-2">{actions(row)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
