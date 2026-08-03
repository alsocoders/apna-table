import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function CustomizationDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "category", header: "Category", accessorKey: "category" },
      { id: "price", header: "Price", accessorKey: "price" },
    ],
    []
  )

  return (
    <DemoSection
      id="customization"
      title="Customization"
      description="classNames, className, tableClassName, headerClassName, and icons prop for theming."
      tags={["classNames", "icons", "CSS variables"]}
    >
      <ApnaTable
        mode="client"
        title="Themed table"
        description="Custom card border and title color via classNames."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 8)}
        className="demo-themed-table"
        classNames={{
          card: "demo-themed-table__card",
          title: "demo-themed-table__title",
          th: "demo-themed-table__th",
        }}
        icons={{
          sortAsc: <span aria-hidden>↑</span>,
          sortDesc: <span aria-hidden>↓</span>,
          sortNone: <span aria-hidden>↕</span>,
        }}
        initialPageSize={6}
      />
    </DemoSection>
  )
}
