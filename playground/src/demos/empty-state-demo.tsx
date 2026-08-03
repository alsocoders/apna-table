import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product } from "./shared/data"

export function EmptyStateDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "category", header: "Category", accessorKey: "category" },
      { id: "price", header: "Price", accessorKey: "price" },
    ],
    []
  )

  return (
    <DemoSection
      id="empty-state"
      title="Empty state"
      description="When there are no rows, emptyMessage is shown inside the table body."
      tags={["emptyMessage"]}
    >
      <ApnaTable
        mode="client"
        title="No data"
        description="data=[] triggers the empty state."
        columns={columns}
        rowKey="id"
        data={[]}
        emptyMessage="No products found. Add your first product to get started."
        initialPageSize={10}
      />
    </DemoSection>
  )
}
