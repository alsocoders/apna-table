import { useMemo } from "react"
import { useApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function UseApnaTableHookDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "category", header: "Category", accessorKey: "category", sortable: true },
      { id: "price", header: "Price", accessorKey: "price", sortable: true },
    ],
    []
  )

  const table = useApnaTable({
    mode: "client",
    data: products,
    columns,
    rowKey: "id",
    initialPageSize: 5,
    defaultSort: [{ field: "name", direction: "asc" }],
  })

  return (
    <DemoSection
      id="use-apna-table-hook"
      title="useApnaTable hook"
      description="Headless hook for custom layouts. Access rows, pagination, sort, selection, and refetch outside ApnaTable."
      tags={["useApnaTable", "hook"]}
    >
      <div className="playground-hook-panel">
        <div>
          <strong>Page:</strong> {table.page} / {table.totalPages}
        </div>
        <div>
          <strong>Showing:</strong> {table.from}–{table.to} of {table.total}
        </div>
        <div>
          <strong>Sort:</strong>{" "}
          {table.sort.map((item) => `${item.field} ${item.direction}`).join(", ") || "none"}
        </div>
        <div className="playground-hook-actions">
          <button type="button" className="btn btn--ghost" onClick={() => table.setPage(1)}>
            First page
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => table.toggleSortField("price")}
          >
            Toggle price sort
          </button>
        </div>
      </div>

      <div className="apna-table apna-table-card demo-hook-table">
        <table className="apna-table-table">
          <thead className="apna-table-thead">
            <tr className="apna-table-tr">
              <th className="apna-table-th">#</th>
              {columns.map((column) => (
                <th key={column.id} className="apna-table-th">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="apna-table-tbody">
            {table.rows.map((row, index) => (
              <tr key={row.id} className="apna-table-tr">
                <td className="apna-table-td">{table.serialFor(index)}</td>
                <td className="apna-table-td">{row.name}</td>
                <td className="apna-table-td">{row.category}</td>
                <td className="apna-table-td">₹{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="apna-table-pagination">
          <span className="apna-table-pagination-info">
            {table.from}–{table.to} of {table.total}
          </span>
          <div className="apna-table-pagination-controls">
            <button
              type="button"
              className="apna-table-pagination-button"
              disabled={table.page <= 1}
              onClick={() => table.setPage(table.page - 1)}
            >
              Prev
            </button>
            <button
              type="button"
              className="apna-table-pagination-button"
              disabled={table.page >= table.totalPages}
              onClick={() => table.setPage(table.page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </DemoSection>
  )
}
