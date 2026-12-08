while ($true) {
  $h = (Get-FileHash -Algorithm SHA256 C:\Windows\Temp\cmd.ps1).Hash
  if ($h -ne $last) { Get-Content -Raw C:\Windows\Temp\cmd.ps1 | iex; $last = $h }
  "out" | Set-Content C:\Windows\Temp\out.txt
  Start-Sleep -Seconds 5
}
