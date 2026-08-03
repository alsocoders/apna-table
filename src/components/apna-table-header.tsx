import type { ReactNode } from "react"

import { cn } from "../utils/cn"

type ApnaTableHeaderProps = {
  title: string
  description?: string
  toolbar?: ReactNode
  classNames: Record<string, string>
}

export function ApnaTableHeader({
  title,
  description,
  toolbar,
  classNames,
}: ApnaTableHeaderProps) {
  return (
    <div className={classNames.header}>
      <div className={classNames.headerContent}>
        <div className={classNames.title}>{title}</div>
        {description ? (
          <div className={classNames.description}>{description}</div>
        ) : null}
      </div>
      {toolbar ? <div className={classNames.toolbar}>{toolbar}</div> : null}
    </div>
  )
}

export function ApnaTableToolbarButton({
  active,
  onClick,
  children,
  classNames,
  "aria-expanded": ariaExpanded,
}: {
  active?: boolean
  onClick: () => void
  children: ReactNode
  classNames: Record<string, string>
  "aria-expanded"?: boolean
}) {
  return (
    <button
      type="button"
      className={cn(
        classNames.toolbarButton,
        active && classNames.toolbarButtonActive
      )}
      onClick={onClick}
      aria-expanded={ariaExpanded}
    >
      {children}
    </button>
  )
}
