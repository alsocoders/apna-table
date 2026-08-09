import { ApnaSelect } from "@alsocoder/apna-select"
import { useCallback, useMemo } from "react"

import type { ApnaTableIcons } from "../types"
import { getPageItems } from "../hooks/use-apna-table-pagination"
import { cn } from "../utils/cn"

export type ApnaTablePaginationProps = {
  page: number
  pageSize: number
  total: number
  totalPages: number
  from: number
  to: number
  pageSizeOptions: number[]
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  disabled?: boolean
  icons: Required<ApnaTableIcons>
  classNames: Record<string, string>
}

export function ApnaTablePagination({
  page,
  pageSize,
  total,
  totalPages,
  from,
  to,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
  disabled,
  icons,
  classNames,
}: ApnaTablePaginationProps) {
  const pageItems = getPageItems(page, totalPages)
  const sizeOptions = useMemo(
    () =>
      pageSizeOptions.map((size) => ({
        value: String(size),
        label: `${size} / page`,
      })),
    [pageSizeOptions]
  )
  const handlePageSizeChange = useCallback(
    (value: string) => onPageSizeChange(Number(value)),
    [onPageSizeChange]
  )

  return (
    <div className={cn(classNames.pagination, disabled && classNames.loading)}>
      <div className={classNames.paginationInfo}>
        <div className="apna-table-pagination-size">
          <ApnaSelect
            options={sizeOptions}
            value={String(pageSize)}
            onValueChange={handlePageSizeChange}
            disabled={disabled}
            className="apna-table-pagination-size-select"
          />
        </div>
        <span className="apna-table-pagination-range">
          {total === 0 ? (
            "No results"
          ) : (
            <>
              Showing <span className="apna-table-pagination-range-strong">{from}–{to}</span> of{" "}
              <span className="apna-table-pagination-range-strong">{total}</span>
            </>
          )}
        </span>
      </div>

      <div className={classNames.paginationControls}>
        <button
          type="button"
          className={classNames.paginationButton}
          aria-label="First page"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(1)}
        >
          {icons.chevronsLeft}
        </button>
        <button
          type="button"
          className={classNames.paginationButton}
          aria-label="Previous page"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {icons.chevronLeft}
        </button>

        {pageItems.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className={classNames.paginationEllipsis}
              aria-hidden
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={cn(
                classNames.paginationButton,
                item === page && classNames.paginationButtonActive
              )}
              aria-label={`Page ${item}`}
              aria-current={item === page ? "page" : undefined}
              disabled={disabled}
              onClick={() => onPageChange(item)}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          className={classNames.paginationButton}
          aria-label="Next page"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          {icons.chevronRight}
        </button>
        <button
          type="button"
          className={classNames.paginationButton}
          aria-label="Last page"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(totalPages)}
        >
          {icons.chevronsRight}
        </button>
      </div>
    </div>
  )
}
