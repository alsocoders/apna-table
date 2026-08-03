import type { ApnaTableActionsConfig, ApnaTableIcons, ApnaTableRowAction } from "../types"
import { ApnaTableActionsDropdown } from "./apna-table-actions-dropdown"
import { ApnaTableActionsInline } from "./apna-table-actions-inline"

type ApnaTableActionsCellProps<T> = {
  row: T
  actions: ApnaTableActionsConfig<T>
  icons: Required<ApnaTableIcons>
  classNames: Record<string, string>
}

function resolveItems<T>(
  items: ApnaTableActionsConfig<T>["items"],
  row: T
): ApnaTableRowAction<T>[] {
  return typeof items === "function" ? items(row) : items
}

export function ApnaTableActionsCell<T>({
  row,
  actions,
  icons,
  classNames,
}: ApnaTableActionsCellProps<T>) {
  const items = resolveItems(actions.items, row)
  const variant = actions.variant ?? "dropdown"

  if (variant === "inline") {
    return (
      <ApnaTableActionsInline row={row} items={items} classNames={classNames} />
    )
  }

  return (
    <ApnaTableActionsDropdown
      row={row}
      items={items}
      icons={icons}
      classNames={classNames}
    />
  )
}

export function ApnaTableActionsHead({
  header = "Actions",
  className,
}: {
  header?: string
  className?: string
}) {
  return <span>{header}</span>
}
