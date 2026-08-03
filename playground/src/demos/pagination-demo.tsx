import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function PaginationDemo() {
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
      id="pagination"
      title="Pagination"
      description="initialPageSize and pageSizeOptions control rows per page and the page-size dropdown."
      tags={["initialPageSize", "pageSizeOptions"]}
    >
      <ApnaTable
        mode="client"
        title="Custom page sizes"
        description="Try 5, 10, 25, or 50 rows per page."
        columns={columns}
        rowKey="id"
        data={products}
        initialPageSize={5}
        pageSizeOptions={[5, 10, 25, 50]}
      />
    </DemoSection>
  )
}
