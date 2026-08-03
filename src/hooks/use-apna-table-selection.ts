import { useCallback, useState } from "react"

import { getRowKey } from "../utils/get-row-key"

export function useApnaTableSelection<T>(
  rowKey: keyof T | ((row: T) => string)
) {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  const isSelected = useCallback(
    (key: string) => selectedKeys.includes(key),
    [selectedKeys]
  )

  const toggleRow = useCallback(
    (key: string) => {
      setSelectedKeys((current) =>
        current.includes(key)
          ? current.filter((item) => item !== key)
          : [...current, key]
      )
    },
    []
  )

  const toggleAll = useCallback(
    (rows: T[]) => {
      const keys = rows.map((row) => getRowKey(row, rowKey))
      const allSelected = keys.length > 0 && keys.every((key) => selectedKeys.includes(key))

      if (allSelected) {
        setSelectedKeys((current) => current.filter((key) => !keys.includes(key)))
        return
      }

      setSelectedKeys((current) => Array.from(new Set([...current, ...keys])))
    },
    [rowKey, selectedKeys]
  )

  const clearSelection = useCallback(() => {
    setSelectedKeys([])
  }, [])

  const isAllSelected = useCallback(
    (rows: T[]) => {
      if (!rows.length) return false
      return rows.every((row) => selectedKeys.includes(getRowKey(row, rowKey)))
    },
    [rowKey, selectedKeys]
  )

  const isSomeSelected = useCallback(
    (rows: T[]) => {
      if (!rows.length) return false
      return rows.some((row) => selectedKeys.includes(getRowKey(row, rowKey)))
    },
    [rowKey, selectedKeys]
  )

  const getSelectedRows = useCallback(
    (rows: T[]) => rows.filter((row) => selectedKeys.includes(getRowKey(row, rowKey))),
    [rowKey, selectedKeys]
  )

  return {
    selectedKeys,
    setSelectedKeys,
    isSelected,
    toggleRow,
    toggleAll,
    clearSelection,
    isAllSelected,
    isSomeSelected,
    getSelectedRows,
  }
}
