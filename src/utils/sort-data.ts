import type { ApnaTableSort } from "../types"

function compareValues(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0
  if (a == null) return -1
  if (b == null) return 1

  if (typeof a === "number" && typeof b === "number") {
    return a - b
  }

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime()
  }

  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: "base",
  })
}

export function sortData<T>(
  data: T[],
  sort: ApnaTableSort[],
  getFieldValue: (row: T, field: string) => unknown
): T[] {
  if (!sort.length) return data

  return [...data].sort((rowA, rowB) => {
    for (const { field, direction } of sort) {
      const valueA = getFieldValue(rowA, field)
      const valueB = getFieldValue(rowB, field)
      const compared = compareValues(valueA, valueB)

      if (compared !== 0) {
        return direction === "asc" ? compared : -compared
      }
    }

    return 0
  })
}

export function toggleSort(
  current: ApnaTableSort[],
  field: string,
  multi = false
): ApnaTableSort[] {
  const existing = current.find((item) => item.field === field)

  if (!existing) {
    return multi ? [...current, { field, direction: "asc" }] : [{ field, direction: "asc" }]
  }

  if (existing.direction === "asc") {
    return current.map((item) =>
      item.field === field ? { ...item, direction: "desc" as const } : item
    )
  }

  if (multi) {
    return current.filter((item) => item.field !== field)
  }

  return []
}

export function buildSortQuery(sort: ApnaTableSort[]): string | undefined {
  if (!sort.length) return undefined
  return sort.map(({ field, direction }) => `${field}:${direction}`).join(",")
}
