# Routine maintenance script to restart Print Spooler after driver update
$svcName = 'Spooler'
Stop-Service -Name $svcName -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Set-Service -Name $svcName -StartupType Automatic
Start-Service -Name $svcName
Write-Output "Maintenance completed for $svcName"
