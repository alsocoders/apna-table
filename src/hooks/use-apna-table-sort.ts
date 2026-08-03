import { useCallback, useState } from "react"

import type { ApnaTableSort } from "../types"
import { toggleSort as toggleSortUtil } from "../utils/sort-data"

export function useApnaTableSort(
  defaultSort: ApnaTableSort[] = [],
  controlledSort?: ApnaTableSort[],
  onSortChange?: (sort: ApnaTableSort[]) => void,
  multiSort = false
) {
  const [uncontrolledSort, setUncontrolledSort] = useState<ApnaTableSort[]>(defaultSort)
  const isControlled = controlledSort !== undefined
  const sort = isControlled ? controlledSort : uncontrolledSort

  const setSort = useCallback(
    (nextSort: ApnaTableSort[]) => {
      if (!isControlled) {
        setUncontrolledSort(nextSort)
      }
      onSortChange?.(nextSort)
    },
    [isControlled, onSortChange]
  )

  const toggleSortField = useCallback(
    (field: string) => {
      setSort(toggleSortUtil(sort, field, multiSort))
    },
    [multiSort, setSort, sort]
  )

  return {
    sort,
    setSort,
    toggleSortField,
  }
}
