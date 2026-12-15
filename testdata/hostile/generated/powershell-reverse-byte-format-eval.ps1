function DecodeBytes (${source}) {
  [Byte[]]${result} = ${source}.Clone()
  for (${cursor}=0; ${cursor} -lt ${source}.Count; ${cursor}++) {
    ${result}[${source}."Co`Unt"-${cursor}-1] = ${source}[${cursor}] + 3
  }
  return ${result}
}
&("{1}{0}" -f 'x','ie') 'Write-Output 1'
