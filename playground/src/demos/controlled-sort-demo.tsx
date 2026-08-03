import { useMemo, useState } from "react"
import { ApnaTable, type ApnaTableColumn, type ApnaTableSort } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function ControlledSortDemo() {
  const [sort, setSort] = useState<ApnaTableSort[]>([
    { field: "name", direction: "asc" },
  ])

  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "category", header: "Category", accessorKey: "category", sortable: true },
      { id: "price", header: "Price", accessorKey: "price", sortable: true },
    ],
    []
  )

  return (
    <DemoSection
      id="controlled-sort"
      title="Controlled sort"
      description="sort + onSortChange for external state. Useful when parent needs to know or persist sort."
      tags={["sort", "onSortChange", "controlled"]}
    >
      <div className="playground-state">
        Current sort:{" "}
        {sort.length
          ? sort.map((item) => `${item.field} (${item.direction})`).join(", ")
          : "none"}
      </div>
      <ApnaTable
        mode="client"
        title="Controlled sorting"
        description="Sort state is lifted to parent and displayed above."
        columns={columns}
        rowKey="id"
        data={products}
        sort={sort}
        onSortChange={setSort}
        initialPageSize={8}
      />
    </DemoSection>
  )
}
