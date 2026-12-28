import { ApnaDatePicker, ApnaDateRangePicker } from "@alsocoder/apna-date-picker"
import { ApnaInput } from "@alsocoder/apna-input"
import { ApnaSelect } from "@alsocoder/apna-select"

import type { ApnaTableFilter } from "../types"
import { cn } from "../utils/cn"

type ApnaTableFiltersProps = {
  filters: ApnaTableFilter[]
  filtersOpen: boolean
  classNames: Record<string, string>
}

function ApnaTableFilterControl({
  filter,
  className,
}: {
  filter: ApnaTableFilter
  className?: string
}) {
  if (filter.type === "input") {
    return (
      <ApnaInput
        placeholder={filter.placeholder}
        value={filter.value}
        onValueChange={filter.onValueChange}
        disabled={filter.disabled}
        left={filter.left}
        className={className}
      />
    )
  }

  if (filter.type === "select") {
    return (
      <div className={cn(className)}>
        <ApnaSelect
          options={filter.options}
          value={filter.value}
          onValueChange={filter.onValueChange}
          placeholder={filter.placeholder}
          disabled={filter.disabled}
          className="apna-table-filter-select"
        />
      </div>
    )
  }

  if (filter.type === "date") {
    return (
      <div className={cn(className)}>
        <ApnaDatePicker
          value={filter.value}
          onValueChange={filter.onValueChange}
          placeholder={filter.placeholder}
          className="apna-table-filter-date"
        />
      </div>
    )
  }

  return (
    <div className={cn(className)}>
      <ApnaDateRangePicker
        value={filter.value}
        onValueChange={filter.onValueChange}
        placeholder={filter.placeholder}
        className="apna-table-filter-date-range"
      />
    </div>
  )
}

export function ApnaTableFilters({
  filters,
  filtersOpen,
  classNames,
}: ApnaTableFiltersProps) {
  const [primary, ...rest] = filters

  return (
    <div className={classNames.filters}>
      {primary ? (
        <ApnaTableFilterControl
          filter={primary}
          className={cn(classNames.filterItem, "apna-table-filter-item--primary")}
        />
      ) : null}

      {filtersOpen
        ? rest.map((filter) => (
            <ApnaTableFilterControl
              key={filter.key}
              filter={filter}
              className={classNames.filterItem}
            />
          ))
        : null}
    </div>
  )
}
