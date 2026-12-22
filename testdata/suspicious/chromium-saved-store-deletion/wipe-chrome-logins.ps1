$root = Join-Path $env:LOCALAPPDATA 'Google\Chrome\User Data'
foreach ($store in 'Default\Login Data', 'Default\Web Data') {
  Remove-Item -LiteralPath (Join-Path $root $store) -Force -ErrorAction SilentlyContinue
}
