interface Column<T> {
  header: string
  accessor: keyof T
  cell?: (value: any, row: T) => React.ReactNode
  align?: 'left' | 'center' | 'right'
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  rowKey: keyof T
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  rowKey,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-muted/40">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.accessor)}
                className={`px-6 py-3 font-semibold text-muted-foreground text-${col.align || 'left'}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={String(row[rowKey])} className="border-b border-border hover:bg-muted/20 transition-colors">
              {columns.map((col) => (
                <td key={String(col.accessor)} className={`px-6 py-4 text-${col.align || 'left'}`}>
                  {col.cell ? col.cell(row[col.accessor], row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
