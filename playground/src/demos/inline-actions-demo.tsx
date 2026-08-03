import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"
import { EditIcon, TrashIcon } from "./shared/icons"

export function InlineActionsDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "sku", header: "SKU", accessorKey: "sku" },
      { id: "stock", header: "Stock", accessorKey: "stock", align: "center" },
    ],
    []
  )

  return (
    <DemoSection
      id="inline-actions"
      title="Inline row actions"
      description="variant inline shows icon buttons side by side. position start places actions after checkbox/S.No."
      tags={["actions", "variant: inline", "position: start", "iconOnly"]}
    >
      <ApnaTable
        mode="client"
        title="Inline icon actions"
        description="Edit and delete buttons at the start of each row."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 10)}
        showSerialNumber
        actions={{
          variant: "inline",
          position: "start",
          items: [
            {
              key: "edit",
              label: "Edit",
              icon: <EditIcon />,
              iconOnly: true,
              onAction: (row) => alert(`Edit ${row.name}`),
            },
            {
              key: "delete",
              label: "Delete",
              icon: <TrashIcon />,
              iconOnly: true,
              destructive: true,
              onAction: (row) => alert(`Delete ${row.name}`),
            },
          ],
        }}
        initialPageSize={6}
      />
    </DemoSection>
  )
}
