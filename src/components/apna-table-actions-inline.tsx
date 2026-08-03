import type { ApnaTableRowAction } from "../types"
import { cn } from "../utils/cn"

type ApnaTableActionsInlineProps<T> = {
  row: T
  items: ApnaTableRowAction<T>[]
  classNames: Record<string, string>
}

function isHidden<T>(action: ApnaTableRowAction<T>, row: T) {
  if (typeof action.hidden === "function") return action.hidden(row)
  return Boolean(action.hidden)
}

function isDisabled<T>(action: ApnaTableRowAction<T>, row: T) {
  if (typeof action.disabled === "function") return action.disabled(row)
  return Boolean(action.disabled)
}

export function ApnaTableActionsInline<T>({
  row,
  items,
  classNames,
}: ApnaTableActionsInlineProps<T>) {
  const visibleItems = items.filter((item) => !isHidden(item, row))

  if (!visibleItems.length) return null

  return (
    <div className={classNames.actionsInline}>
      {visibleItems.map((action) => (
        <button
          key={action.key}
          type="button"
          className={cn(
            classNames.actionButton,
            action.destructive && classNames.actionButtonDestructive
          )}
          disabled={isDisabled(action, row)}
          aria-label={action.iconOnly ? action.label : undefined}
          onClick={() => {
            void action.onAction(row)
          }}
        >
          {action.icon ? (
            <span className={classNames.actionIcon}>{action.icon}</span>
          ) : null}
          {!action.iconOnly ? <span>{action.label}</span> : null}
        </button>
      ))}
    </div>
  )
}
