# Changelog

## 0.1.3 — 2026-09-24

### Fixed
- Fixed duplicate data fetch on mount: added `areFilterValuesEqual` shallow comparison and `prevFilterValuesRef` in `useApnaTable` to prevent redundant fetches when filter options (e.g. role lists) load asynchronously.
- Skipped redundant initial 250ms debounce timeout on first render in `useDebouncedValue`.

## 0.1.2 — 2026-08-09

### Changed

- Pagination UI — page number items, page-size select, and navigation button layout
- Default pagination icons updated for clearer prev/next/first/last affordances

### Fixed

- `useApnaTablePagination` page item calculation for ellipsis gaps
- Pagination disabled state when table is loading

## 0.1.1 — 2026-08-03

### Fixed

- Server mode pagination and filter edge cases

## 0.1.0 — 2026-08-01

### Added

- `ApnaTable` with client/server modes, sorting, filters, pagination, row selection, bulk actions
- Column visibility, density toggle, and toolbar slot API
