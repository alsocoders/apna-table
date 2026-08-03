import * as DropdownMenu from "@radix-ui/react-dropdown-menu"

import type { ApnaTableIcons, ApnaTableRowAction } from "../types"
import { cn } from "../utils/cn"

type ApnaTableActionsDropdownProps<T> = {
  row: T
  items: ApnaTableRowAction<T>[]
  icons: Required<ApnaTableIcons>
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

export function ApnaTableActionsDropdown<T>({
  row,
  items,
  icons,
  classNames,
}: ApnaTableActionsDropdownProps<T>) {
  const visibleItems = items.filter((item) => !isHidden(item, row))

  if (!visibleItems.length) return null

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className={classNames.dropdownTrigger}
          aria-label="Row actions"
        >
          {icons.more}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={classNames.dropdownContent}
          align="end"
          sideOffset={4}
        >
          {visibleItems.map((action) => (
            <DropdownMenu.Item
              key={action.key}
              className={cn(
                classNames.dropdownItem,
                action.destructive && classNames.dropdownItemDestructive
              )}
              disabled={isDisabled(action, row)}
              onSelect={() => {
                void action.onAction(row)
              }}
            >
              {action.icon ? (
                <span className={classNames.actionIcon}>{action.icon}</span>
              ) : null}
              <span>{action.label}</span>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
