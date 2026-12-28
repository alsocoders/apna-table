import type { ApnaTableColumn } from "../types"
import { cn } from "../utils/cn"
import { buildColumnStyle } from "../utils/style"

type ApnaTableSkeletonProps<T> = {
  columns: ApnaTableColumn<T>[]
  rows: number
  showSerialNumber?: boolean
  selectable?: boolean
  showActions?: boolean
  actionsPosition?: "start" | "end"
  classNames: Record<string, string>
}

function ActionsSkeletonCell({ classNames }: { classNames: Record<string, string> }) {
  return (
    <td className={cn(classNames.td, classNames.actionsCell)}>
      <div className={cn(classNames.skeletonCell, "apna-table-skeleton-cell--actions")} />
    </td>
  )
}

export function ApnaTableSkeleton<T>({
  columns,
  rows,
  showSerialNumber,
  selectable,
  showActions,
  actionsPosition = "end",
  classNames,
}: ApnaTableSkeletonProps<T>) {
  return (
    <>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <tr key={`skeleton-${rowIndex}`} className={classNames.skeletonRow}>
          {selectable ? (
            <td className={cn(classNames.td, classNames.checkboxCell)}>
              <div className={cn(classNames.skeletonCell, "apna-table-skeleton-cell--checkbox")} />
            </td>
          ) : null}

          {showSerialNumber ? (
            <td className={cn(classNames.td, classNames.snoCell)}>
              <div className={cn(classNames.skeletonCell, "apna-table-skeleton-cell--sno")} />
            </td>
          ) : null}

          {showActions && actionsPosition === "start" ? (
            <ActionsSkeletonCell classNames={classNames} />
          ) : null}

          {columns.map((column) => {
            const colStyle = buildColumnStyle({
              width: column.width,
              minWidth: column.minWidth,
              maxWidth: column.maxWidth,
              style: column.style,
            })
            return (
              <td
                key={column.id}
                style={colStyle}
                className={cn(classNames.td, column.className)}
              >
                <div className={classNames.skeletonCell} />
              </td>
            )
          })}

          {showActions && actionsPosition === "end" ? (
            <ActionsSkeletonCell classNames={classNames} />
          ) : null}
        </tr>
      ))}
    </>
  )
}
