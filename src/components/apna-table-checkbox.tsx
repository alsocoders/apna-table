import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"

import { IconCheck } from "../icons/default-icons"
import { cn } from "../utils/cn"

type ApnaTableCheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  className?: string
}

export function ApnaTableCheckbox({
  className,
  ...props
}: ApnaTableCheckboxProps) {
  return (
    <CheckboxPrimitive.Root className={cn("apna-table-checkbox", className)} {...props}>
      <CheckboxPrimitive.Indicator className="apna-table-checkbox-indicator">
        <IconCheck />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
