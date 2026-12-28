import type { ReactNode } from "react"

import type {
  ApnaTableActionsConfig,
  ApnaTableColumn,
  ApnaTableIcons,
  ApnaTableSort,
} from "../types"
import { getColumnSortField } from "../hooks/use-apna-table"
import {
  getAlignClass,
  getColumnHiddenClass,
} from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { buildColumnStyle, resolveDimension } from "../utils/style"
import { ApnaTableActionsHead } from "./apna-table-actions"
import { ApnaTableCheckbox } from "./apna-table-checkbox"

type ApnaTableHeadProps<T> = {
  columns: ApnaTableColumn<T>[]
  sort: ApnaTableSort[]
  onSort: (field: string) => void
  showSerialNumber?: boolean
  selectable?: boolean
  showActions?: boolean
  actionsPosition?: "start" | "end"
  actions?: ApnaTableActionsConfig<T>
  isAllSelected: boolean
  isSomeSelected: boolean
  onToggleAll: () => void
  icons: Required<ApnaTableIcons>
  classNames: Record<string, string>
}

function getSortState(sort: ApnaTableSort[], field: string) {
  return sort.find((item) => item.field === field)
}

function renderSortIcon(
  state: ApnaTableSort | undefined,
  icons: Required<ApnaTableIcons>
) {
  if (!state) return icons.sortNone
  return state.direction === "asc" ? icons.sortAsc : icons.sortDesc
}

function ActionsHeaderCell<T>({
  actions,
  classNames,
}: {
  actions?: ApnaTableActionsConfig<T>
  classNames: Record<string, string>
}) {
  const actionsStyle = buildColumnStyle({
    width: actions?.width ?? 64,
    minWidth: actions?.minWidth ?? 64,
    
    style: actions?.headerStyle ?? actions?.style,
  })

  return (
    <th
      style={actionsStyle}
      className={cn(
        classNames.th,
        classNames.actionsHead,
        actions?.headerClassName,
        actions?.className
      )}
    >
      <div
        className="apna-table-head-inner"
        style={{
          minWidth: resolveDimension(actions?.minWidth ?? actions?.width ?? 64),
        }}
      >
        <ApnaTableActionsHead header={actions?.header} />
      </div>
    </th>
  )
}

export function ApnaTableHead<T>({
  columns,
  sort,
  onSort,
  showSerialNumber,
  selectable,
  showActions,
  actionsPosition = "end",
  actions,
  isAllSelected,
  isSomeSelected,
  onToggleAll,
  icons,
  classNames,
}: ApnaTableHeadProps<T>) {
  const renderActions = showActions ? (
    <ActionsHeaderCell actions={actions} classNames={classNames} />
  ) : null

  return (
    <thead className={classNames.thead}>
      <tr className={classNames.tr}>
        {selectable ? (
          <th className={cn(classNames.th, classNames.checkboxHead)}>
            <div className="apna-table-head-inner" style={{ minWidth: "2.75rem" }}>
              <ApnaTableCheckbox
                checked={isAllSelected ? true : isSomeSelected ? "indeterminate" : false}
                onCheckedChange={onToggleAll}
                aria-label="Select all rows"
              />
            </div>
          </th>
        ) : null}

        {showSerialNumber ? (
          <th className={cn(classNames.th, classNames.snoHead)}>
            <div className="apna-table-head-inner" style={{ minWidth: "3.5rem" }}>
              S.No
            </div>
          </th>
        ) : null}

        {actionsPosition === "start" ? renderActions : null}

        {columns.map((column) => {
          const sortField = getColumnSortField(column)
          const sortState = getSortState(sort, sortField)
          const isSortable = Boolean(column.sortable)
          const colStyle = buildColumnStyle({
            width: column.width,
            minWidth: column.minWidth,
            
            style: column.headerStyle ?? column.style,
          })

          const innerStyle: React.CSSProperties = {
            minWidth: column.minWidth ? resolveDimension(column.minWidth) : undefined,
            
          }

          return (
            <th
              key={column.id}
              style={colStyle}
              className={cn(
                classNames.th,
                getAlignClass(column.align, classNames),
                getColumnHiddenClass(column.hidden, classNames),
                column.className,
                column.headerClassName,
                isSortable && classNames.thSortable,
                sortState && classNames.thSorted
              )}
            >
              <div className="apna-table-head-inner" style={innerStyle}>
                {isSortable ? (
                  <button
                    type="button"
                    className="apna-table-sort-button"
                    onClick={() => onSort(sortField)}
                  >
                    <span>{column.header}</span>
                    <span className={classNames.sortIcon}>
                      {renderSortIcon(sortState, icons)}
                    </span>
                  </button>
                ) : (
                  column.header
                )}
              </div>
            </th>
          )
        })}

        {actionsPosition === "end" ? renderActions : null}
      </tr>
    </thead>
  )
}
