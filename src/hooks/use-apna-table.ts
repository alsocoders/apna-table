import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import type {
  ApnaTableActionsConfig,
  ApnaTableColumn,
  ApnaTableFilter,
  ApnaTableFetchParams,
  ApnaTableFetchResult,
  ApnaTableSort,
  UseApnaTableOptions,
  UseApnaTableReturn,
} from "../types"
import { buildFilterParams } from "../utils/build-fetch-params"
import { sortData } from "../utils/sort-data"
import { useApnaTablePagination } from "./use-apna-table-pagination"
import { useApnaTableSelection } from "./use-apna-table-selection"
import { useApnaTableSort } from "./use-apna-table-sort"
import { useDebouncedValue } from "./use-debounced-value"

function areFilterValuesEqual(
  a: Record<string, string | undefined>,
  b: Record<string, string | undefined>
): boolean {
  const aKeys = Object.keys(a)
  const bKeys = Object.keys(b)
  if (aKeys.length !== bKeys.length) return false
  for (const k of aKeys) {
    if (a[k] !== b[k]) return false
  }
  return true
}

function getFilterValues(filters?: ApnaTableFilter[]): Record<string, string | undefined> {
  if (!filters?.length) return {}

  const values: Record<string, string | undefined> = {}

  for (const filter of filters) {
    if (filter.type === "dateRange") {
      values[`${filter.key}From`] = filter.value.from || undefined
      values[`${filter.key}To`] = filter.value.to || undefined
      continue
    }

    values[filter.key] = filter.value || undefined
  }

  return values
}

function getFieldValue<T>(
  row: T,
  field: string,
  columns: ApnaTableColumn<T>[]
): unknown {
  const column = columns.find(
    (item) => item.id === field || item.sortKey === field || item.accessorKey === field
  )

  if (column?.accessorKey) {
    return row[column.accessorKey]
  }

  return (row as Record<string, unknown>)[field]
}

function applyClientFilters<T>(
  data: T[],
  filters?: ApnaTableFilter[],
  values?: Record<string, string | undefined>
): T[] {
  if (!filters?.length) return data

  return data.filter((row) =>
    filters.every((filter) => {
      if (filter.type === "input") {
        const query = (values?.[filter.key] ?? "").trim().toLowerCase()
        if (!query) return true
        return JSON.stringify(row).toLowerCase().includes(query)
      }

      if (filter.type === "select") {
        const selected = values?.[filter.key] ?? ""
        if (!selected || selected === "all") return true
        const record = row as Record<string, unknown>
        if (filter.key in record) {
          return String(record[filter.key]) === selected
        }
        return JSON.stringify(row).toLowerCase().includes(selected.toLowerCase())
      }

      return true
    })
  )
}

export function useApnaTable<T>({
  mode,
  data = [],
  fetchData,
  columns,
  rowKey,
  filters,
  initialPageSize = 10,
  pageSizeOptions,
  sort: controlledSort,
  defaultSort = [],
  onSortChange,
  multiSort = false,
  loading: externalLoading,
  refreshKey,
}: UseApnaTableOptions<T>): UseApnaTableReturn<T> {
  const [serverRows, setServerRows] = useState<T[]>([])
  const [serverTotal, setServerTotal] = useState(0)
  const [internalLoading, setInternalLoading] = useState(mode === "server")
  const [clientProcessing, setClientProcessing] = useState(false)
  const [refetchToken, setRefetchToken] = useState(0)
  const abortRef = useRef<AbortController | null>(null)
  const skipClientProcessingRef = useRef(true)
  const fetchDataRef = useRef(fetchData)
  fetchDataRef.current = fetchData

  const rawFilterValues = useMemo(() => getFilterValues(filters), [filters])
  const prevFilterValuesRef = useRef(rawFilterValues)

  const stableFilterValues = useMemo(() => {
    if (areFilterValuesEqual(prevFilterValuesRef.current, rawFilterValues)) {
      return prevFilterValuesRef.current
    }
    prevFilterValuesRef.current = rawFilterValues
    return rawFilterValues
  }, [rawFilterValues])

  const debouncedFilterValues = useDebouncedValue(stableFilterValues, 250)

  const { sort, setSort, toggleSortField } = useApnaTableSort(
    defaultSort,
    controlledSort,
    onSortChange,
    multiSort
  )

  const selection = useApnaTableSelection<T>(rowKey)

  const clientFilteredData = useMemo(
    () =>
      mode === "client"
        ? applyClientFilters(data, filters, debouncedFilterValues)
        : data,
    [data, debouncedFilterValues, filters, mode]
  )

  const clientSortedData = useMemo(
    () =>
      mode === "client"
        ? sortData(clientFilteredData, sort, (row, field) =>
            getFieldValue(row, field, columns)
          )
        : clientFilteredData,
    [clientFilteredData, columns, mode, sort]
  )

  const resetKey = useMemo(
    () =>
      `${JSON.stringify(debouncedFilterValues)}|${sort.map((item) => `${item.field}:${item.direction}`).join(",")}`,
    [debouncedFilterValues, sort]
  )

  const pagination = useApnaTablePagination({
    total: mode === "client" ? clientSortedData.length : serverTotal,
    initialPageSize,
    pageSizeOptions,
    resetKey,
  })

  useEffect(() => {
    if (mode !== "client") return

    if (skipClientProcessingRef.current) {
      skipClientProcessingRef.current = false
      return
    }

    setClientProcessing(true)
    const timer = window.setTimeout(() => setClientProcessing(false), 200)

    return () => {
      window.clearTimeout(timer)
    }
  }, [debouncedFilterValues, mode, pagination.page, pagination.pageSize, sort])

  useEffect(() => {
    if (mode !== "server" || !fetchDataRef.current) return

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    let cancelled = false

    async function load() {
      const fetchData = fetchDataRef.current
      if (!fetchData) return

      setInternalLoading(true)

      try {
        const params: ApnaTableFetchParams = {
          page: pagination.page,
          pageSize: pagination.pageSize,
          sort,
          filters: buildFilterParams(filters, debouncedFilterValues),
          signal: controller.signal,
        }

        const result: ApnaTableFetchResult<T> = await fetchData(params)

        if (!cancelled) {
          setServerRows(result.items)
          setServerTotal(result.total)
        }
      } catch (error) {
        if (!cancelled && !(error instanceof DOMException && error.name === "AbortError")) {
          setServerRows([])
          setServerTotal(0)
        }
      } finally {
        if (!cancelled) {
          setInternalLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [
    debouncedFilterValues,
      mode,
    pagination.page,
    pagination.pageSize,
    refetchToken,
    refreshKey,
    sort,
  ])

  const rows = useMemo(() => {
    if (mode === "server") return serverRows
    return pagination.sliceItems(clientSortedData)
  }, [clientSortedData, mode, pagination, serverRows])

  const loading =
    externalLoading ??
    (mode === "server" ? internalLoading : clientProcessing)

  const selectedRows = useMemo(
    () => selection.getSelectedRows(rows),
    [rows, selection]
  )

  const refetch = useCallback(() => {
    setRefetchToken((current) => current + 1)
  }, [])

  return {
    rows,
    total: mode === "client" ? clientSortedData.length : serverTotal,
    loading,
    page: pagination.page,
    pageSize: pagination.pageSize,
    totalPages: pagination.totalPages,
    from: pagination.from,
    to: pagination.to,
    pageSizeOptions: pagination.pageSizeOptions,
    setPage: pagination.setPage,
    setPageSize: pagination.setPageSize,
    serialFor: pagination.serialFor,
    sort,
    setSort,
    toggleSortField,
    selectedKeys: selection.selectedKeys,
    selectedRows,
    isSelected: selection.isSelected,
    toggleRow: (key: string) => selection.toggleRow(key),
    toggleAll: selection.toggleAll,
    clearSelection: selection.clearSelection,
    isAllSelected: selection.isAllSelected,
    isSomeSelected: selection.isSomeSelected,
    refetch,
  }
}

export function getColumnSortField<T>(column: ApnaTableColumn<T>): string {
  return column.sortKey ?? String(column.accessorKey ?? column.id)
}

export function shouldShowActions<T>(
  actions?: ApnaTableActionsConfig<T>
): boolean {
  if (!actions?.items) return false
  if (actions.show === false) return false
  return true
}
