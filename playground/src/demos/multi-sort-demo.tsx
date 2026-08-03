import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function MultiSortDemo() {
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
      id="multi-sort"
      title="Multi-sort"
      description="multiSort lets you sort by multiple columns. Server mode sends sort=field:dir,field:dir."
      tags={["multiSort"]}
    >
      <ApnaTable
        mode="client"
        title="Multi-column sort"
        description="Shift+click or click multiple headers (multiSort enabled)."
        columns={columns}
        rowKey="id"
        data={products}
        multiSort
        initialPageSize={10}
      />
    </DemoSection>
  )
}
