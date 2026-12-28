import type { ApnaTableProps } from "../types"
import { useApnaTable, shouldShowActions } from "../hooks/use-apna-table"
import { defaultClassNames, mergeClassNames } from "../styles/default-class-names"
import { mergeIcons } from "../icons/default-icons"
import { getRowKey } from "../utils/get-row-key"
import { ApnaTableToolbar } from "./apna-table-toolbar"
import { ApnaTableHead } from "./apna-table-head"
import { ApnaTableRow } from "./apna-table-row"
import { ApnaTablePagination } from "./apna-table-pagination"
import { ApnaTableSkeleton } from "./apna-table-skeleton"
import { ApnaTableEmpty } from "./apna-table-empty"
import { cn } from "../utils/cn"

export function ApnaTable<T>(props: ApnaTableProps<T>) {
  const {
    title,
    description,
    columns,
    rowKey,
    showSerialNumber,
    selectable,
    bulkActions,
    actions,
    filters,
    headerActions,
    initialPageSize = 10,
    pageSizeOptions,
    loading: externalLoading,
    skeletonRows,
    emptyMessage = "No results found.",
    className,
    classNames: classNamesProp,
    icons: iconsProp,
    tableClassName,
    headerClassName,
    sort: controlledSort,
    defaultSort,
    onSortChange,
    multiSort,
    layout = "auto",
    minWidth,
    tableStyle,
    refreshKey,
  } = props

  const mode = props.mode
  const data = mode === "client" ? props.data : undefined
  const fetchData = mode === "server" ? props.fetchData : undefined

  const table = useApnaTable({
    mode,
    data,
    fetchData,
    columns,
    rowKey,
    filters,
    initialPageSize,
    pageSizeOptions,
    sort: controlledSort,
    defaultSort,
    onSortChange,
    multiSort,
    loading: externalLoading,
    refreshKey,
  })

  const classNames = mergeClassNames(defaultClassNames, classNamesProp, {
    className,
    tableClassName,
    headerClassName,
  })

  const icons = mergeIcons(iconsProp)
  const showActions = shouldShowActions(actions)
  const actionsPosition = actions?.position ?? "end"
  const skeletonRowCount = skeletonRows ?? table.pageSize
  const showSkeleton = table.loading

  const colSpan =
    columns.length +
    (showSerialNumber ? 1 : 0) +
    (selectable ? 1 : 0) +
    (showActions ? 1 : 0)

  return (
    <div className={cn(classNames.root, classNames.card)}>
      <ApnaTableToolbar
        title={title}
        description={description}
        filters={filters}
        headerActions={headerActions}
        bulkActions={bulkActions}
        selectedCount={table.selectedKeys.length}
        onBulkAction={(action) => {
          void action.onAction(table.selectedRows, table.selectedKeys)
        }}
        icons={icons}
        classNames={classNames}
      />

      <div className={classNames.scroll}>
        <table
          className={cn(
            classNames.table,
            layout === "fixed" && classNames.tableFixed
          )}
          style={{
            minWidth: typeof minWidth === "number" ? `${minWidth}px` : minWidth,
            ...tableStyle,
          }}
        >
          <ApnaTableHead
            columns={columns}
            sort={table.sort}
            onSort={table.toggleSortField}
            showSerialNumber={showSerialNumber}
            selectable={selectable}
            showActions={showActions}
            actionsPosition={actionsPosition}
            actions={actions}
            isAllSelected={table.isAllSelected(table.rows)}
            isSomeSelected={table.isSomeSelected(table.rows)}
            onToggleAll={() => table.toggleAll(table.rows)}
            icons={icons}
            classNames={classNames}
          />

          <tbody className={classNames.tbody}>
            {showSkeleton ? (
              <ApnaTableSkeleton
                columns={columns}
                rows={skeletonRowCount}
                showSerialNumber={showSerialNumber}
                selectable={selectable}
                showActions={showActions}
                actionsPosition={actionsPosition}
                classNames={classNames}
              />
            ) : table.rows.length === 0 ? (
              <ApnaTableEmpty
                colSpan={colSpan}
                message={emptyMessage}
                classNames={classNames}
              />
            ) : (
              table.rows.map((row, index) => {
                const key = getRowKey(row, rowKey)
                return (
                  <ApnaTableRow
                    key={key}
                    row={row}
                    rowKey={key}
                    index={index}
                    serial={table.serialFor(index)}
                    columns={columns}
                    showSerialNumber={showSerialNumber}
                    selectable={selectable}
                    selected={table.isSelected(key)}
                    onToggleSelect={() => table.toggleRow(key)}
                    showActions={showActions}
                    actionsPosition={actionsPosition}
                    actions={actions}
                    icons={icons}
                    classNames={classNames}
                  />
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <ApnaTablePagination
        page={table.page}
        pageSize={table.pageSize}
        total={table.total}
        totalPages={table.totalPages}
        from={table.from}
        to={table.to}
        pageSizeOptions={table.pageSizeOptions}
        onPageChange={table.setPage}
        onPageSizeChange={table.setPageSize}
        disabled={table.loading}
        icons={icons}
        classNames={classNames}
      />
    </div>
  )
}
