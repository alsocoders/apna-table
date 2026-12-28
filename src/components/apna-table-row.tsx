import type { ReactNode } from "react"

import type {
  ApnaTableActionsConfig,
  ApnaTableColumn,
  ApnaTableIcons,
} from "../types"
import {
  getAlignClass,
  getColumnHiddenClass,
} from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { buildColumnStyle, resolveDimension } from "../utils/style"
import { ApnaTableActionsCell } from "./apna-table-actions"
import { ApnaTableCheckbox } from "./apna-table-checkbox"

type ApnaTableRowProps<T> = {
  row: T
  rowKey: string
  index: number
  serial: number
  columns: ApnaTableColumn<T>[]
  showSerialNumber?: boolean
  selectable?: boolean
  selected?: boolean
  onToggleSelect?: () => void
  showActions?: boolean
  actionsPosition?: "start" | "end"
  actions?: ApnaTableActionsConfig<T>
  icons: Required<ApnaTableIcons>
  classNames: Record<string, string>
}

function getCellValue<T>(row: T, column: ApnaTableColumn<T>): ReactNode {
  if (column.cell) {
    return null
  }

  if (column.accessorKey) {
    const value = row[column.accessorKey]
    return value == null ? "" : String(value)
  }

  return ""
}

function ActionsCell<T>({
  row,
  actions,
  icons,
  classNames,
}: {
  row: T
  actions: ApnaTableActionsConfig<T>
  icons: Required<ApnaTableIcons>
  classNames: Record<string, string>
}) {
  const actionsStyle = buildColumnStyle({
    width: actions.width ?? 64,
    minWidth: actions.minWidth ?? 64,
    
    style: actions.style,
  })

  return (
    <td
      style={actionsStyle}
      className={cn(classNames.td, classNames.actionsCell, actions.className)}
    >
      <div
        className="apna-table-cell-inner"
        style={{
          minWidth: resolveDimension(actions.minWidth ?? actions.width ?? 64),
        }}
      >
        <ApnaTableActionsCell
          row={row}
          actions={actions}
          icons={icons}
          classNames={classNames}
        />
      </div>
    </td>
  )
}

export function ApnaTableRow<T>({
  row,
  rowKey,
  index,
  serial,
  columns,
  showSerialNumber,
  selectable,
  selected,
  onToggleSelect,
  showActions,
  actionsPosition = "end",
  actions,
  icons,
  classNames,
}: ApnaTableRowProps<T>) {
  const actionsCell =
    showActions && actions ? (
      <ActionsCell
        row={row}
        actions={actions}
        icons={icons}
        classNames={classNames}
      />
    ) : null

  return (
    <tr className={classNames.tr} data-row-key={rowKey}>
      {selectable ? (
        <td className={cn(classNames.td, classNames.checkboxCell)}>
          <div className="apna-table-cell-inner" style={{ minWidth: "2.75rem" }}>
            <ApnaTableCheckbox
              checked={selected}
              onCheckedChange={onToggleSelect}
              aria-label={`Select row ${serial}`}
            />
          </div>
        </td>
      ) : null}

      {showSerialNumber ? (
        <td className={cn(classNames.td, classNames.snoCell)}>
          <div className="apna-table-cell-inner" style={{ minWidth: "3.5rem" }}>
            {serial}
          </div>
        </td>
      ) : null}

      {actionsPosition === "start" ? actionsCell : null}

      {columns.map((column) => {
        const colStyle = buildColumnStyle({
          width: column.width,
          minWidth: column.minWidth,
          
          style: column.style,
        })

        const innerStyle: React.CSSProperties = {
          minWidth: column.minWidth ? resolveDimension(column.minWidth) : undefined,
          
        }

        return (
          <td
            key={column.id}
            style={colStyle}
            className={cn(
              classNames.td,
              getAlignClass(column.align, classNames),
              getColumnHiddenClass(column.hidden, classNames),
              column.className
            )}
          >
            <div className="apna-table-cell-inner" style={innerStyle}>
              {column.cell
                ? column.cell({ row, index, serial })
                : getCellValue(row, column)}
            </div>
          </td>
        )
      })}

      {actionsPosition === "end" ? actionsCell : null}
    </tr>
  )
}
