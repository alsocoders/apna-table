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
  return (
    <td className={cn(classNames.td, classNames.actionsCell, actions.className)}>
      <ApnaTableActionsCell
        row={row}
        actions={actions}
        icons={icons}
        classNames={classNames}
      />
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
      {showSerialNumber ? (
        <td className={cn(classNames.td, classNames.snoCell)}>{serial}</td>
      ) : null}

      {selectable ? (
        <td className={cn(classNames.td, classNames.checkboxCell)}>
          <ApnaTableCheckbox
            checked={selected}
            onCheckedChange={onToggleSelect}
            aria-label={`Select row ${serial}`}
          />
        </td>
      ) : null}

      {actionsPosition === "start" ? actionsCell : null}

      {columns.map((column) => (
        <td
          key={column.id}
          className={cn(
            classNames.td,
            getAlignClass(column.align, classNames),
            getColumnHiddenClass(column.hidden, classNames),
            column.className
          )}
        >
          {column.cell
            ? column.cell({ row, index, serial })
            : getCellValue(row, column)}
        </td>
      ))}

      {actionsPosition === "end" ? actionsCell : null}
    </tr>
  )
}
