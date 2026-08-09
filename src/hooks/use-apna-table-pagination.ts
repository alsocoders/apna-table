import { useCallback, useEffect, useMemo, useState } from "react"

import type { ApnaTableSort } from "../types"

const DEFAULT_PAGE_SIZES = [10, 25, 50, 100] as const

export type UseApnaTablePaginationOptions = {
  total: number
  initialPageSize?: number
  pageSizeOptions?: readonly number[]
  resetKey?: string | number
}

export function useApnaTablePagination({
  total,
  initialPageSize = 10,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  resetKey,
}: UseApnaTablePaginationOptions) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSizeState] = useState(initialPageSize)

  const totalPages = Math.max(1, Math.ceil(total / pageSize) || 1)
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  useEffect(() => {
    setPage(1)
  }, [resetKey])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size)
    setPage(1)
  }, [])

  function sliceItems<T>(items: T[]) {
    const start = (page - 1) * pageSize
    return items.slice(start, start + pageSize)
  }

  function serialFor(index: number) {
    return (page - 1) * pageSize + index + 1
  }

  const stablePageSizeOptions = useMemo(
    () => [...pageSizeOptions],
    [pageSizeOptions]
  )

  return {
    page,
    pageSize,
    totalPages,
    from,
    to,
    total,
    pageSizeOptions: stablePageSizeOptions,
    setPage,
    setPageSize,
    sliceItems,
    serialFor,
  }
}

export function getPageItems(
  current: number,
  totalPages: number
): Array<number | "ellipsis"> {
  if (totalPages <= 0) return []
  if (totalPages === 1) return [1]
  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const items: Array<number | "ellipsis"> = [1]

  let left: number
  let right: number

  if (current <= 2) {
    left = 2
    right = 2
  } else if (current >= totalPages - 1) {
    left = totalPages - 1
    right = totalPages - 1
  } else {
    left = current
    right = current
  }

  if (left > 2) {
    items.push("ellipsis")
  }

  for (let pageNum = left; pageNum <= right; pageNum += 1) {
    items.push(pageNum)
  }

  if (right < totalPages - 1) {
    items.push("ellipsis")
  }

  items.push(totalPages)
  return items
}
