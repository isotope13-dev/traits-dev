try {
  $child = Start-Process -FilePath $psExe -Verb RunAs -ArgumentList $psArgs -PassThru -ErrorAction Stop
} catch {
  Out-Result $false "declined"; return
}
$deadline = (Get-Date).AddMinutes(9)
do {
  Start-Sleep -Milliseconds 500
  try { $s = Get-Content -LiteralPath $Status -Raw | ConvertFrom-Json } catch { }
  if ($s.state -eq "done") { Out-Result $true "ok"; return }
} while ((Get-Date) -lt $deadline)
