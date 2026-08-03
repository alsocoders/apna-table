import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function HiddenActionsDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "category", header: "Category", accessorKey: "category" },
    ],
    []
  )

  return (
    <DemoSection
      id="hidden-actions"
      title="Hide actions column"
      description="actions.show = false hides the entire actions column even if items are defined."
      tags={["actions.show: false"]}
    >
      <ApnaTable
        mode="client"
        title="No actions column"
        description="Useful for read-only tables."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 8)}
        actions={{
          show: false,
          items: [{ key: "noop", label: "Hidden", onAction: () => {} }],
        }}
        initialPageSize={6}
      />
    </DemoSection>
  )
}
