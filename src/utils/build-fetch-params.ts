import type { ApnaTableFilter } from "../types"
import { buildSortQuery } from "./sort-data"

export function buildFilterParams(
  filters: ApnaTableFilter[] | undefined,
  values: Record<string, string | undefined>
): Record<string, string | undefined> {
  const params: Record<string, string | undefined> = {}

  if (!filters?.length) {
    return { ...values }
  }

  for (const filter of filters) {
    if (filter.type === "dateRange") {
      params[`${filter.key}From`] = values[`${filter.key}From`]
      params[`${filter.key}To`] = values[`${filter.key}To`]
      continue
    }

    const value = values[filter.key]
    if (value !== undefined && value !== "") {
      params[filter.key] = value
    }
  }

  return params
}

export function buildFetchQueryString(params: {
  page: number
  pageSize: number
  sort: { field: string; direction: "asc" | "desc" }[]
  filters: Record<string, string | undefined>
}): string {
  const query = new URLSearchParams()
  query.set("page", String(params.page))
  query.set("pageSize", String(params.pageSize))

  const sortQuery = buildSortQuery(params.sort)
  if (sortQuery) {
    query.set("sort", sortQuery)
  }

  for (const [key, value] of Object.entries(params.filters)) {
    if (value !== undefined && value !== "") {
      query.set(key, value)
    }
  }

  return query.toString()
}
