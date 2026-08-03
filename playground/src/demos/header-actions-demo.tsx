import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product, products } from "./shared/data"
import { PlusIcon } from "./shared/icons"

export function HeaderActionsDemo() {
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
      id="header-actions"
      title="Header actions"
      description="headerActions slot in the toolbar for buttons like Add, Export, etc."
      tags={["headerActions"]}
    >
      <ApnaTable
        mode="client"
        title="Products"
        description="Add product button in the header toolbar."
        columns={columns}
        rowKey="id"
        data={products.slice(0, 10)}
        headerActions={
          <button type="button" className="btn" onClick={() => alert("Add product")}>
            <PlusIcon />
            Add product
          </button>
        }
        initialPageSize={8}
      />
    </DemoSection>
  )
}
