import type { ComponentType } from "react"
import { BasicClientDemo } from "./basic-client-demo"
import { ServerModeDemo } from "./server-mode-demo"
import { FiltersDemo } from "./filters-demo"
import { SortingDemo } from "./sorting-demo"
import { MultiSortDemo } from "./multi-sort-demo"
import { PaginationDemo } from "./pagination-demo"
import { SerialNumberDemo } from "./serial-number-demo"
import { SelectionBulkDemo } from "./selection-bulk-demo"
import { DropdownActionsDemo } from "./dropdown-actions-demo"
import { InlineActionsDemo } from "./inline-actions-demo"
import { SkeletonLoadingDemo } from "./skeleton-loading-demo"
import { EmptyStateDemo } from "./empty-state-demo"
import { ResponsiveColumnsDemo } from "./responsive-columns-demo"
import { CustomCellsDemo } from "./custom-cells-demo"
import { ConditionalActionsDemo } from "./conditional-actions-demo"
import { HeaderActionsDemo } from "./header-actions-demo"
import { ControlledSortDemo } from "./controlled-sort-demo"
import { ExternalLoadingDemo } from "./external-loading-demo"
import { CustomizationDemo } from "./customization-demo"
import { HiddenActionsDemo } from "./hidden-actions-demo"
import { UseApnaTableHookDemo } from "./use-apna-table-hook-demo"

export type PlaygroundDemo = {
  id: string
  title: string
  component: ComponentType
}

export const playgroundDemos: PlaygroundDemo[] = [
  { id: "basic-client", title: "Basic client mode", component: BasicClientDemo },
  { id: "server-mode", title: "Server mode", component: ServerModeDemo },
  { id: "filters", title: "Filters", component: FiltersDemo },
  { id: "sorting", title: "Sorting", component: SortingDemo },
  { id: "multi-sort", title: "Multi-sort", component: MultiSortDemo },
  { id: "pagination", title: "Pagination", component: PaginationDemo },
  { id: "serial-number", title: "Serial number", component: SerialNumberDemo },
  { id: "selection-bulk", title: "Selection & bulk actions", component: SelectionBulkDemo },
  { id: "dropdown-actions", title: "Dropdown actions", component: DropdownActionsDemo },
  { id: "inline-actions", title: "Inline actions", component: InlineActionsDemo },
  { id: "conditional-actions", title: "Conditional actions", component: ConditionalActionsDemo },
  { id: "hidden-actions", title: "Hide actions", component: HiddenActionsDemo },
  { id: "header-actions", title: "Header actions", component: HeaderActionsDemo },
  { id: "skeleton-loading", title: "Skeleton loading", component: SkeletonLoadingDemo },
  { id: "empty-state", title: "Empty state", component: EmptyStateDemo },
  { id: "responsive-columns", title: "Responsive columns", component: ResponsiveColumnsDemo },
  { id: "custom-cells", title: "Custom cells", component: CustomCellsDemo },
  { id: "controlled-sort", title: "Controlled sort", component: ControlledSortDemo },
  { id: "external-loading", title: "External loading", component: ExternalLoadingDemo },
  { id: "customization", title: "Customization", component: CustomizationDemo },
  { id: "use-apna-table-hook", title: "useApnaTable hook", component: UseApnaTableHookDemo },
]
