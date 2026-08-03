import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"
import { EditIcon, EyeIcon } from "./shared/icons"

export function ConditionalActionsDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "status", header: "Status", accessorKey: "status" },
      { id: "stock", header: "Stock", accessorKey: "stock", align: "center" },
    ],
    []
  )

  return (
    <DemoSection
      id="conditional-actions"
      title="Conditional actions"
      description="Per-row disabled, hidden, and dynamic items function. Inactive rows cannot be edited; out-of-stock rows hide View."
      tags={["disabled", "hidden", "dynamic items"]}
    >
      <ApnaTable
        mode="client"
        title="Smart actions"
        description="Try rows with inactive status or zero stock."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 12)}
        actions={{
          variant: "dropdown",
          items: (row) => [
            {
              key: "view",
              label: "View",
              icon: <EyeIcon />,
              hidden: row.stock === 0,
              onAction: () => alert(`View ${row.name}`),
            },
            {
              key: "edit",
              label: "Edit",
              icon: <EditIcon />,
              disabled: row.status === "inactive",
              onAction: () => alert(`Edit ${row.name}`),
            },
          ],
        }}
        initialPageSize={8}
      />
    </DemoSection>
  )
}
