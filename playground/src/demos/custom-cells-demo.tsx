import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"

function StatusBadge({ status }: { status: Product["status"] }) {
  return (
    <span className={`badge badge--${status === "active" ? "published" : "draft"}`}>
      {status}
    </span>
  )
}

export function CustomCellsDemo() {
  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      {
        id: "name",
        header: "Product",
        cell: ({ row }) => (
          <div>
            <div style={{ fontWeight: 600 }}>{row.name}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{row.sku}</div>
          </div>
        ),
        sortable: true,
        sortKey: "name",
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.status} />,
        align: "center",
        sortable: true,
        sortKey: "status",
      },
      {
        id: "price",
        header: "Price",
        cell: ({ row }) => `₹${row.price.toLocaleString("en-IN")}`,
        align: "right",
        sortable: true,
        sortKey: "price",
      },
      {
        id: "stock",
        header: "Stock",
        cell: ({ row }) => (
          <span style={{ color: row.stock < 20 ? "var(--destructive)" : undefined }}>
            {row.stock}
          </span>
        ),
        align: "center",
        sortable: true,
        sortKey: "stock",
      },
    ],
    []
  )

  return (
    <DemoSection
      id="custom-cells"
      title="Custom cells & alignment"
      description="cell renderer for custom JSX. align left | center | right. sortKey when accessorKey is not used."
      tags={["cell", "align", "sortKey"]}
    >
      <ApnaTable
        mode="client"
        title="Custom renderers"
        description="Badges, compound cells, and conditional styling."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 12)}
        showSerialNumber
        initialPageSize={8}
      />
    </DemoSection>
  )
}
