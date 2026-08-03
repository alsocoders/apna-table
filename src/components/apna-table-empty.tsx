type ApnaTableEmptyProps = {
  colSpan: number
  message: string
  classNames: Record<string, string>
}

export function ApnaTableEmpty({
  colSpan,
  message,
  classNames,
}: ApnaTableEmptyProps) {
  return (
    <tr className={classNames.tr}>
      <td colSpan={colSpan} className={classNames.empty}>
        {message}
      </td>
    </tr>
  )
}
