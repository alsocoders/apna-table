import * as DropdownMenu from "@radix-ui/react-dropdown-menu"

import type { ApnaTableBulkAction } from "../types"
import { cn } from "../utils/cn"

type ApnaTableBulkActionsProps<T> = {
  actions: ApnaTableBulkAction<T>[]
  selectedCount: number
  onAction: (action: ApnaTableBulkAction<T>) => void
  classNames: Record<string, string>
}

export function ApnaTableBulkActions<T>({
  actions,
  selectedCount,
  onAction,
  classNames,
}: ApnaTableBulkActionsProps<T>) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button type="button" className={classNames.toolbarButton}>
          Bulk actions ({selectedCount})
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className={classNames.dropdownContent} align="end" sideOffset={4}>
          {actions.map((action) => (
            <DropdownMenu.Item
              key={action.key}
              className={cn(
                classNames.dropdownItem,
                action.destructive && classNames.dropdownItemDestructive
              )}
              onSelect={() => onAction(action)}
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
