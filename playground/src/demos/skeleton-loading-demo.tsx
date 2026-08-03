import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type User } from "./shared/data"
import { mockFetchUsers } from "./shared/mock-fetch"

export function SkeletonLoadingDemo() {
  const columns = useMemo<ApnaTableColumn<User>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "email", header: "Email", accessorKey: "email", sortable: true },
      { id: "role", header: "Role", accessorKey: "role", sortable: true },
    ],
    []
  )

  return (
    <DemoSection
      id="skeleton-loading"
      title="Skeleton loading"
      description="Server fetch shows shimmer skeleton rows during loading. skeletonRows sets how many placeholder rows appear."
      tags={["skeletonRows", "loading"]}
    >
      <ApnaTable
        mode="server"
        title="Slow API (1.2s)"
        description="Change page or sort to see skeleton. Debounced search waits 250ms before fetch."
        columns={columns}
        rowKey="id"
        fetchData={(params) => mockFetchUsers(params, 1200)}
        skeletonRows={10}
        initialPageSize={10}
      />
    </DemoSection>
  )
}
