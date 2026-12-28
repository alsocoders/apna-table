import type { CSSProperties } from "react"

export function resolveDimension(val?: string | number): string | undefined {
  if (val == null || val === "") return undefined
  return typeof val === "number" ? `${val}px` : String(val)
}

export function buildColumnStyle(options?: {
  width?: string | number
  minWidth?: string | number
  style?: CSSProperties
}): CSSProperties | undefined {
  if (!options) return undefined
  const { width, minWidth, style } = options
  const w = resolveDimension(width)
  const minW = resolveDimension(minWidth)

  if (!w && !minW && !style) return undefined

  return {
    ...(w ? { width: w } : minW ? { width: minW } : {}),
    ...(minW ? { minWidth: minW } : {}),
    ...style,
  }
}
