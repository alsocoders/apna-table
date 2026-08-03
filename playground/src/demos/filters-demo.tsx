import { useMemo, useState } from "react"
import type { ApnaDateRangeValue } from "@alsocoder/apna-date-picker"
import { ApnaTable, type ApnaTableColumn, type ApnaTableFilter } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type Product } from "./shared/data"
import { mockFetchProducts } from "./shared/mock-fetch"
import { SearchIcon } from "./shared/icons"

export function FiltersDemo() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [status, setStatus] = useState("all")
  const [date, setDate] = useState("")
  const [createdRange, setCreatedRange] = useState<ApnaDateRangeValue>({ from: "", to: "" })

  const columns = useMemo<ApnaTableColumn<Product>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "category", header: "Category", accessorKey: "category", sortable: true },
      { id: "status", header: "Status", accessorKey: "status", sortable: true },
      {
        id: "createdAt",
        header: "Created",
        accessorKey: "createdAt",
        sortable: true,
        cell: ({ row }) => new Date(row.createdAt).toLocaleDateString(),
      },
    ],
    []
  )

  const filters = useMemo<ApnaTableFilter[]>(
    () => [
      {
        key: "search",
        type: "input",
        placeholder: "Search products…",
        value: search,
        onValueChange: setSearch,
        left: <SearchIcon />,
      },
      {
        key: "category",
        type: "select",
        value: category,
        onValueChange: setCategory,
        options: [
          { value: "all", label: "All categories" },
          { value: "Electronics", label: "Electronics" },
          { value: "Furniture", label: "Furniture" },
          { value: "Clothing", label: "Clothing" },
        ],
      },
      {
        key: "status",
        type: "select",
        value: status,
        onValueChange: setStatus,
        options: [
          { value: "all", label: "All statuses" },
          { value: "active", label: "Active" },
          { value: "inactive", label: "Inactive" },
        ],
      },
      {
        key: "date",
        type: "date",
        placeholder: "Exact date",
        value: date,
        onValueChange: setDate,
      },
      {
        key: "created",
        type: "dateRange",
        placeholder: "Created range",
        value: createdRange,
        onValueChange: setCreatedRange,
      },
    ],
    [category, createdRange, date, search, status]
  )

  return (
    <DemoSection
      id="filters"
      title="Filters"
      description="input, select, date, and dateRange filters. First filter stays visible; others open via Show filters."
      tags={["input", "select", "date", "dateRange", "debounce"]}
    >
      <ApnaTable
        mode="server"
        title="All filter types"
        description="Server mode so date filters apply on mock API."
        columns={columns}
        rowKey="id"
        fetchData={(params) => mockFetchProducts(params)}
        filters={filters}
        initialPageSize={8}
        skeletonRows={6}
      />
    </DemoSection>
  )
}
