import type { ReactNode } from "react"

import type { ApnaTableIcons } from "../types"

export const defaultIcons: Required<ApnaTableIcons> = {
  filter: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
    </svg>
  ),
  more: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  ),
  sortAsc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M8 9l4-4 4 4M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sortDesc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M8 15l4 4 4-4M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sortNone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M8 9l4-4 4 4M8 15l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chevronLeft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chevronRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chevronsLeft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M13 6l-6 6 6 6M19 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  chevronsRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M5 6l6 6-6 6M11 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export function mergeIcons(icons?: ApnaTableIcons): Required<ApnaTableIcons> {
  return {
    filter: icons?.filter ?? defaultIcons.filter,
    more: icons?.more ?? defaultIcons.more,
    sortAsc: icons?.sortAsc ?? defaultIcons.sortAsc,
    sortDesc: icons?.sortDesc ?? defaultIcons.sortDesc,
    sortNone: icons?.sortNone ?? defaultIcons.sortNone,
    chevronLeft: icons?.chevronLeft ?? defaultIcons.chevronLeft,
    chevronRight: icons?.chevronRight ?? defaultIcons.chevronRight,
    chevronsLeft: icons?.chevronsLeft ?? defaultIcons.chevronsLeft,
    chevronsRight: icons?.chevronsRight ?? defaultIcons.chevronsRight,
  }
}

export function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export type { ReactNode }
