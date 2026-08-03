import { useMemo, useState } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

export function ExternalLoadingDemo() {
  const [loading, setLoading] = useState(false)

  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name" },
      { id: "category", header: "Category", accessorKey: "category" },
      { id: "price", header: "Price", accessorKey: "price" },
    ],
    []
  )

  function simulateLoad() {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  return (
    <DemoSection
      id="external-loading"
      title="External loading"
      description="loading prop overrides internal loading. Existing rows stay visible while loading (no skeleton if rows exist)."
      tags={["loading prop"]}
    >
      <div className="playground-controls">
        <button type="button" className="btn" onClick={simulateLoad}>
          Simulate 1.5s load
        </button>
      </div>
      <ApnaTable
        mode="client"
        title="Manual loading"
        description="Click the button — pagination disables and overlay state applies."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 10)}
        loading={loading}
        initialPageSize={8}
      />
    </DemoSection>
  )
}
