export type Product = {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  status: "active" | "inactive"
  createdAt: string
}

export type User = {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
}

export const products: Product[] = Array.from({ length: 35 }, (_, index) => ({
  id: String(index + 1),
  name: `Product ${index + 1}`,
  sku: `SKU-${String(index + 1).padStart(4, "0")}`,
  category: ["Electronics", "Furniture", "Clothing"][index % 3],
  price: 499 + index * 37,
  stock: (index * 7) % 120,
  status: index % 5 === 0 ? "inactive" : "active",
  createdAt: new Date(2026, index % 12, (index % 28) + 1).toISOString().slice(0, 10),
}))

export const users: User[] = Array.from({ length: 137 }, (_, index) => ({
  id: String(index + 1),
  name: `User ${index + 1}`,
  email: `user${index + 1}@example.com`,
  role: ["admin", "editor", "viewer"][index % 3],
  createdAt: new Date(2026, index % 12, (index % 28) + 1).toISOString(),
}))

export const productColumns = [
  { id: "name", header: "Name", accessorKey: "name" as const, sortable: true },
  { id: "sku", header: "SKU", accessorKey: "sku" as const, sortable: true, hidden: "sm" as const },
  { id: "category", header: "Category", accessorKey: "category" as const, sortable: true },
  {
    id: "price",
    header: "Price",
    accessorKey: "price" as const,
    sortable: true,
    cell: ({ row }: { row: Product }) => `₹${row.price.toLocaleString()}`,
  },
  { id: "stock", header: "Stock", accessorKey: "stock" as const, sortable: true },
]
