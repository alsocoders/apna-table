import { useState } from "react"

import type { ApnaTableBulkAction, ApnaTableFilter, ApnaTableIcons } from "../types"
import { ApnaTableBulkActions } from "./apna-table-bulk-actions"
import { ApnaTableHeader, ApnaTableToolbarButton } from "./apna-table-header"
import { ApnaTableFilters } from "./apna-table-filters"

type ApnaTableToolbarProps<T> = {
  title: string
  description?: string
  filters?: ApnaTableFilter[]
  headerActions?: React.ReactNode
  bulkActions?: ApnaTableBulkAction<T>[]
  selectedCount: number
  onBulkAction: (action: ApnaTableBulkAction<T>) => void
  icons: Required<ApnaTableIcons>
  classNames: Record<string, string>
}

export function ApnaTableToolbar<T>({
  title,
  description,
  filters = [],
  headerActions,
  bulkActions,
  selectedCount,
  onBulkAction,
  icons,
  classNames,
}: ApnaTableToolbarProps<T>) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const hasHiddenFilters = filters.length > 1
  const showBulkActions = Boolean(bulkActions?.length && selectedCount > 0)

  return (
    <>
      <ApnaTableHeader
        title={title}
        description={description}
        classNames={classNames}
        toolbar={
          <>
            {showBulkActions && bulkActions ? (
              <ApnaTableBulkActions
                actions={bulkActions}
                selectedCount={selectedCount}
                onAction={onBulkAction}
                classNames={classNames}
              />
            ) : null}

            {hasHiddenFilters ? (
              <ApnaTableToolbarButton
                active={filtersOpen}
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen((current) => !current)}
                classNames={classNames}
              >
                <span className="apna-table-toolbar-button-icon">{icons.filter}</span>
                {filtersOpen ? "Hide filters" : "Show filters"}
              </ApnaTableToolbarButton>
            ) : null}

            {headerActions}
          </>
        }
      />

      {filters.length > 0 ? (
        <ApnaTableFilters
          filters={filters}
          filtersOpen={filtersOpen}
          classNames={classNames}
        />
      ) : null}
    </>
  )
}
