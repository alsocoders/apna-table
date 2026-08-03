import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"
import { ArchiveIcon, TrashIcon } from "./shared/icons"

export function SelectionBulkDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "category", header: "Category", accessorKey: "category" },
      { id: "status", header: "Status", accessorKey: "status" },
    ],
    []
  )

  return (
    <DemoSection
      id="selection-bulk"
      title="Row selection & bulk actions"
      description="selectable adds checkboxes. bulkActions appear in the toolbar when rows are selected."
      tags={["selectable", "bulkActions"]}
    >
      <ApnaTable
        mode="client"
        title="Select rows"
        description="Select rows to see bulk action buttons in the toolbar."
        columns={columns}
        rowKey="id"
        data={products}
        selectable
        showSerialNumber
        bulkActions={[
          {
            key: "archive",
            label: "Archive selected",
            icon: <ArchiveIcon />,
            onAction: (rows, keys) => alert(`Archive ${rows.length} items\nKeys: ${keys.join(", ")}`),
          },
          {
            key: "delete",
            label: "Delete selected",
            icon: <TrashIcon />,
            destructive: true,
            onAction: (rows) => alert(`Delete ${rows.length} items`),
          },
        ]}
        initialPageSize={8}
      />
    </DemoSection>
  )
}
