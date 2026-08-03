import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, productColumns, products } from "./shared/data"

export function BasicClientDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => productColumns.slice(0, 4),
    []
  )

  return (
    <DemoSection
      id="basic-client"
      title="Basic client mode"
      description="Pass data once — table handles local pagination automatically."
      tags={["mode: client", "pagination"]}
    >
      <ApnaTable
        mode="client"
        title="Products"
        description="Minimal client-side table with sortable columns."
        columns={columns}
        rowKey="id"
        data={products}
        initialPageSize={8}
      />
    </DemoSection>
  )
}
