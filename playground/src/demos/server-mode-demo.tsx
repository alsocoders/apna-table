import { useMemo } from "react"
import { ApnaTable, type ApnaTableColumn } from "@alsocoder/apna-table"
import { DemoSection } from "./shared/DemoSection"
import { type User, users } from "./shared/data"
import { mockFetchUsers } from "./shared/mock-fetch"

export function ServerModeDemo() {
  const columns = useMemo<ApnaTableColumn<User>[]>(
    () => [
      { id: "name", header: "Name", accessorKey: "name", sortable: true },
      { id: "email", header: "Email", accessorKey: "email", sortable: true },
      { id: "role", header: "Role", accessorKey: "role", sortable: true },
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

  return (
    <DemoSection
      id="server-mode"
      title="Server mode"
      description="fetchData receives page, pageSize, sort, and debounced filters. Skeleton shows during API call."
      tags={["mode: server", "fetchData", "skeleton"]}
    >
      <ApnaTable
        mode="server"
        title="Users"
        description="Mock API with 700ms delay."
        columns={columns}
        rowKey="id"
        fetchData={(params) => mockFetchUsers(params)}
        initialPageSize={10}
        skeletonRows={8}
      />
    </DemoSection>
  )
}
