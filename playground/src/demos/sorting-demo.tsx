import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function SortingDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "category", header: "Category", accessorKey: "category", sortable: true },
      { id: "price", header: "Price", accessorKey: "price", sortable: true },
      { id: "stock", header: "Stock", accessorKey: "stock", sortable: true },
    ],
    []
  )

  return (
    <DemoSection
      id="sorting"
      title="Sorting"
      description="Click a sortable header to cycle asc → desc → none. Single-column sort (multiSort off)."
      tags={["sortable", "defaultSort"]}
    >
      <ApnaTable
        mode="client"
        title="Single sort"
        description="Click column headers to sort."
        columns={columns}
        rowKey="id"
        data={products}
        defaultSort={[{ field: "name", direction: "asc" }]}
        initialPageSize={10}
      />
    </DemoSection>
  )
}
