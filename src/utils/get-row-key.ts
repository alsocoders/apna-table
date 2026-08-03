export function getRowKey<T>(
  row: T,
  rowKey: keyof T | ((row: T) => string)
): string {
  if (typeof rowKey === "function") {
    return rowKey(row)
  }
  const value = row[rowKey]
  return String(value ?? "")
}
