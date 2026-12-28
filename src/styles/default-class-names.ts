export const defaultClassNames = {
  root: "apna-table",
  card: "apna-table-card",
  header: "apna-table-header",
  headerContent: "apna-table-header-content",
  title: "apna-table-title",
  description: "apna-table-description",
  toolbar: "apna-table-toolbar",
  toolbarButton: "apna-table-toolbar-button",
  toolbarButtonActive: "apna-table-toolbar-button--active",
  filters: "apna-table-filters",
  filterItem: "apna-table-filter-item",
  scroll: "apna-table-scroll",
  table: "apna-table-table",
  tableFixed: "apna-table-table--fixed",
  thead: "apna-table-thead",
  tbody: "apna-table-tbody",
  tr: "apna-table-tr",
  th: "apna-table-th",
  td: "apna-table-td",
  thSortable: "apna-table-th--sortable",
  thSorted: "apna-table-th--sorted",
  sortIcon: "apna-table-sort-icon",
  snoHead: "apna-table-sno-head",
  snoCell: "apna-table-sno-cell",
  checkboxHead: "apna-table-checkbox-head",
  checkboxCell: "apna-table-checkbox-cell",
  checkbox: "apna-table-checkbox",
  actionsHead: "apna-table-actions-head",
  actionsCell: "apna-table-actions-cell",
  actionsInline: "apna-table-actions--inline",
  actionsDropdown: "apna-table-actions--dropdown",
  actionButton: "apna-table-action-button",
  actionButtonDestructive: "apna-table-action-button--destructive",
  actionIcon: "apna-table-action-icon",
  dropdownTrigger: "apna-table-dropdown-trigger",
  dropdownContent: "apna-table-dropdown-content",
  dropdownItem: "apna-table-dropdown-item",
  dropdownItemDestructive: "apna-table-dropdown-item--destructive",
  bulkSelect: "apna-table-bulk-select",
  pagination: "apna-table-pagination",
  paginationInfo: "apna-table-pagination-info",
  paginationControls: "apna-table-pagination-controls",
  paginationButton: "apna-table-pagination-button",
  paginationButtonActive: "apna-table-pagination-button--active",
  paginationEllipsis: "apna-table-pagination-ellipsis",
  empty: "apna-table-empty",
  loading: "apna-table-loading",
  skeletonRow: "apna-table-skeleton-row",
  skeletonCell: "apna-table-skeleton-cell",
  colHiddenSm: "apna-table-col--hidden-sm",
  colHiddenMd: "apna-table-col--hidden-md",
  colHiddenLg: "apna-table-col--hidden-lg",
  alignLeft: "apna-table-align--left",
  alignCenter: "apna-table-align--center",
  alignRight: "apna-table-align--right",
} as const

export type ApnaTableClassNames = Partial<
  Record<keyof typeof defaultClassNames, string>
>

export function mergeClassNames(
  defaults: ApnaTableClassNames,
  overrides?: ApnaTableClassNames,
  shortcuts?: {
    className?: string
    tableClassName?: string
    headerClassName?: string
  }
): Record<keyof typeof defaultClassNames, string> {
  const merged = { ...defaults }

  if (overrides) {
    for (const key of Object.keys(overrides) as (keyof ApnaTableClassNames)[]) {
      if (overrides[key]) {
        merged[key] = `${merged[key]} ${overrides[key]}`.trim()
      }
    }
  }

  if (shortcuts?.className) {
    merged.root = `${merged.root} ${shortcuts.className}`.trim()
  }

  if (shortcuts?.tableClassName) {
    merged.table = `${merged.table} ${shortcuts.tableClassName}`.trim()
  }

  if (shortcuts?.headerClassName) {
    merged.header = `${merged.header} ${shortcuts.headerClassName}`.trim()
  }

  return merged as Record<keyof typeof defaultClassNames, string>
}

export function getColumnHiddenClass(
  hidden: boolean | "sm" | "md" | "lg" | undefined,
  classNames: Record<keyof typeof defaultClassNames, string>
): string {
  if (!hidden || hidden === true) return hidden === true ? "apna-table-col--hidden" : ""
  if (hidden === "sm") return classNames.colHiddenSm
  if (hidden === "md") return classNames.colHiddenMd
  if (hidden === "lg") return classNames.colHiddenLg
  return ""
}

export function getAlignClass(
  align: "left" | "center" | "right" | undefined,
  classNames: Record<keyof typeof defaultClassNames, string>
): string {
  if (align === "center") return classNames.alignCenter
  if (align === "right") return classNames.alignRight
  return classNames.alignLeft
}
