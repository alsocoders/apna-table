import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"
import { ArchiveIcon, EditIcon, EyeIcon } from "./shared/icons"

export function DropdownActionsDemo() {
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
      id="dropdown-actions"
      title="Dropdown row actions"
      description="variant dropdown shows an ellipsis menu per row. position end (default) places actions as the last column."
      tags={["actions", "variant: dropdown", "position: end"]}
    >
      <ApnaTable
        mode="client"
        title="Dropdown actions"
        description="Three-dot menu with label + icon items."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 12)}
        actions={{
          variant: "dropdown",
          position: "end",
          items: [
            { key: "view", label: "View", icon: <EyeIcon />, onAction: (row) => alert(`View ${row.name}`) },
            { key: "edit", label: "Edit", icon: <EditIcon />, onAction: (row) => alert(`Edit ${row.name}`) },
            {
              key: "archive",
              label: "Archive",
              icon: <ArchiveIcon />,
              destructive: true,
              onAction: (row) => alert(`Archive ${row.name}`),
            },
          ],
        }}
        initialPageSize={6}
      />
    </DemoSection>
  )
}
