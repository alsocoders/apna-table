import type { ApnaTableFetchParams, ApnaTableFetchResult } from "@alsocoder/apna-table"
import { type Product, type User, products, users } from "./data"

function sortItems<T extends Record<string, unknown>>(
  items: T[],
  sort: { field: string; direction: "asc" | "desc" }[]
) {
  if (!sort.length) return items

  return [...items].sort((a, b) => {
    for (const item of sort) {
      const left = String(a[item.field] ?? "")
      const right = String(b[item.field] ?? "")
      const compared = left.localeCompare(right, undefined, { numeric: true })
      if (compared !== 0) {
        return item.direction === "asc" ? compared : -compared
      }
    }
    return 0
  })
}

function paginate<T>(items: T[], page: number, pageSize: number) {
  const total = items.length
  const start = (page - 1) * pageSize
  return { items: items.slice(start, start + pageSize), total }
}

export async function mockFetchUsers(
  params: ApnaTableFetchParams,
  delayMs = 700
): Promise<ApnaTableFetchResult<User>> {
  await new Promise((resolve) => setTimeout(resolve, delayMs))

  let items = [...users]
  const search = params.filters.search
  const role = params.filters.role

  if (search) {
    items = items.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (role && role !== "all") {
    items = items.filter((user) => user.role === role)
  }

  items = sortItems(items, params.sort)
  return paginate(items, params.page, params.pageSize)
}

export async function mockFetchProducts(
  params: ApnaTableFetchParams,
  delayMs = 700
): Promise<ApnaTableFetchResult<Product>> {
  await new Promise((resolve) => setTimeout(resolve, delayMs))

  let items = [...products]
  const search = params.filters.search
  const category = params.filters.category
  const status = params.filters.status
  const date = params.filters.date
  const createdFrom = params.filters.createdFrom
  const createdTo = params.filters.createdTo

  if (search) {
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (category && category !== "all") {
    items = items.filter((item) => item.category === category)
  }

  if (status && status !== "all") {
    items = items.filter((item) => item.status === status)
  }

  if (date) {
    items = items.filter((item) => item.createdAt === date)
  }

  if (createdFrom) {
    items = items.filter((item) => item.createdAt >= createdFrom)
  }

  if (createdTo) {
    items = items.filter((item) => item.createdAt <= createdTo)
  }

  items = sortItems(items, params.sort)
  return paginate(items, params.page, params.pageSize)
}
