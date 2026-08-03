import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function ResponsiveColumnsDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "sku", header: "SKU", accessorKey: "sku", hidden: "sm" },
      { id: "category", header: "Category", accessorKey: "category", hidden: "md" },
      { id: "price", header: "Price", accessorKey: "price", hidden: "lg" },
      { id: "stock", header: "Stock", accessorKey: "stock" },
    ],
    []
  )

  return (
    <DemoSection
      id="responsive-columns"
      title="Responsive columns"
      description="hidden sm | md | lg hides columns below that breakpoint. Resize the browser to see columns appear."
      tags={["hidden: sm", "hidden: md", "hidden: lg"]}
    >
      <ApnaTable
        mode="client"
        title="Resize to test"
        description="SKU hides on small screens, Category on medium, Price on large."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 15)}
        initialPageSize={8}
      />
    </DemoSection>
  )
}
