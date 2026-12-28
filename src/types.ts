import type { ReactNode } from "react"
import type { ApnaDateRangeValue } from "@alsocoder/apna-date-picker"
import type { ApnaTableClassNames } from "./styles/default-class-names"

export type ApnaTableMode = "client" | "server"

export type ApnaTableSort = {
  field: string
  direction: "asc" | "desc"
}

export type ApnaTableColumn<T> = {
  id: string
  header: ReactNode
  accessorKey?: keyof T
  cell?: (ctx: { row: T; index: number; serial: number }) => ReactNode
  sortable?: boolean
  sortKey?: string
  hidden?: boolean | "sm" | "md" | "lg"
  className?: string
  headerClassName?: string
  align?: "left" | "center" | "right"
  width?: string | number
  minWidth?: string | number
  maxWidth?: string | number
  style?: React.CSSProperties
  headerStyle?: React.CSSProperties
}

export type ApnaTableFilterInput = {
  key: string
  type: "input"
  placeholder?: string
  left?: ReactNode
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
  debounceMs?: number
  className?: string
}

export type ApnaTableFilterSelect = {
  key: string
  type: "select"
  placeholder?: string
  options: { value: string; label: string }[]
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
  className?: string
}

export type ApnaTableFilterDate = {
  key: string
  type: "date"
  placeholder?: string
  value: string
  onValueChange: (value: string) => void
  className?: string
}

export type ApnaTableFilterDateRange = {
  key: string
  type: "dateRange"
  placeholder?: string
  value: ApnaDateRangeValue
  onValueChange: (value: ApnaDateRangeValue) => void
  className?: string
}

export type ApnaTableFilter =
  | ApnaTableFilterInput
  | ApnaTableFilterSelect
  | ApnaTableFilterDate
  | ApnaTableFilterDateRange

export type ApnaTableRowAction<T> = {
  key: string
  label: string
  icon?: ReactNode
  onAction: (row: T) => void | Promise<void>
  disabled?: boolean | ((row: T) => boolean)
  hidden?: boolean | ((row: T) => boolean)
  destructive?: boolean
  iconOnly?: boolean
}

export type ApnaTableActionsConfig<T> = {
  show?: boolean
  position?: "start" | "end"
  variant?: "dropdown" | "inline"
  header?: string
  items: ApnaTableRowAction<T>[] | ((row: T) => ApnaTableRowAction<T>[])
  className?: string
  headerClassName?: string
  width?: string | number
  minWidth?: string | number
  maxWidth?: string | number
  style?: React.CSSProperties
  headerStyle?: React.CSSProperties
}

export type ApnaTableBulkAction<T> = {
  key: string
  label: string
  icon?: ReactNode
  onAction: (rows: T[], keys: string[]) => void | Promise<void>
  disabled?: boolean | ((rows: T[]) => boolean)
  destructive?: boolean
}

export type ApnaTableFetchParams = {
  page: number
  pageSize: number
  sort: ApnaTableSort[]
  filters: Record<string, string | undefined>
  signal?: AbortSignal
}

export type ApnaTableFetchResult<T> = {
  items: T[]
  total: number
  page?: number
  pageSize?: number
}

export type ApnaTableIcons = {
  filter?: ReactNode
  more?: ReactNode
  sortAsc?: ReactNode
  sortDesc?: ReactNode
  sortNone?: ReactNode
  chevronLeft?: ReactNode
  chevronRight?: ReactNode
  chevronsLeft?: ReactNode
  chevronsRight?: ReactNode
}

type ApnaTableBaseProps<T> = {
  title: string
  description?: string
  columns: ApnaTableColumn<T>[]
  rowKey: keyof T | ((row: T) => string)
  showSerialNumber?: boolean
  selectable?: boolean
  bulkActions?: ApnaTableBulkAction<T>[]
  actions?: ApnaTableActionsConfig<T>
  filters?: ApnaTableFilter[]
  headerActions?: ReactNode
  initialPageSize?: number
  pageSizeOptions?: readonly number[]
  loading?: boolean
  skeletonRows?: number
  emptyMessage?: string
  sort?: ApnaTableSort[]
  defaultSort?: ApnaTableSort[]
  onSortChange?: (sort: ApnaTableSort[]) => void
  multiSort?: boolean
  className?: string
  classNames?: ApnaTableClassNames
  icons?: ApnaTableIcons
  tableClassName?: string
  headerClassName?: string
  layout?: "auto" | "fixed"
  minWidth?: string | number
  tableStyle?: React.CSSProperties
  refreshKey?: string | number
}

export type ApnaTableClientProps<T> = ApnaTableBaseProps<T> & {
  mode: "client"
  data: T[]
  fetchData?: never
}

export type ApnaTableServerProps<T> = ApnaTableBaseProps<T> & {
  mode: "server"
  fetchData: (params: ApnaTableFetchParams) => Promise<ApnaTableFetchResult<T>>
  data?: never
}

export type ApnaTableProps<T> = ApnaTableClientProps<T> | ApnaTableServerProps<T>

export type UseApnaTableOptions<T> = {
  mode: ApnaTableMode
  data?: T[]
  fetchData?: (params: ApnaTableFetchParams) => Promise<ApnaTableFetchResult<T>>
  columns: ApnaTableColumn<T>[]
  rowKey: keyof T | ((row: T) => string)
  filters?: ApnaTableFilter[]
  initialPageSize?: number
  pageSizeOptions?: readonly number[]
  sort?: ApnaTableSort[]
  defaultSort?: ApnaTableSort[]
  onSortChange?: (sort: ApnaTableSort[]) => void
  multiSort?: boolean
  loading?: boolean
  refreshKey?: string | number
}

export type UseApnaTableReturn<T> = {
  rows: T[]
  total: number
  loading: boolean
  page: number
  pageSize: number
  totalPages: number
  from: number
  to: number
  pageSizeOptions: number[]
  setPage: (page: number) => void
  setPageSize: (size: number) => void
  serialFor: (index: number) => number
  sort: ApnaTableSort[]
  setSort: (sort: ApnaTableSort[]) => void
  toggleSortField: (field: string) => void
  selectedKeys: string[]
  selectedRows: T[]
  isSelected: (key: string) => boolean
  toggleRow: (key: string) => void
  toggleAll: (rows: T[]) => void
  clearSelection: () => void
  isAllSelected: (rows: T[]) => boolean
  isSomeSelected: (rows: T[]) => boolean
  refetch: () => void
}
