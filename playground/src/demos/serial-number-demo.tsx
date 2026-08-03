import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function SerialNumberDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "sku", header: "SKU", accessorKey: "sku" },
      { id: "category", header: "Category", accessorKey: "category" },
    ],
    []
  )

  return (
    <DemoSection
      id="serial-number"
      title="Serial number (S.No)"
      description="showSerialNumber adds a serial column as the first column. Numbers continue across pages."
      tags={["showSerialNumber"]}
    >
      <ApnaTable
        mode="client"
        title="With S.No column"
        description="Serial numbers update per page (e.g. page 2 starts at 11)."
        columns={columns}
        rowKey="id"
        data={products}
        showSerialNumber
        initialPageSize={10}
      />
    </DemoSection>
  )
}
