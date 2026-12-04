$ErrorActionPreference = 'Continue'

$Watchdog = @'
$createdNew = $false
$Mutex = New-Object System.Threading.Mutex($true, 'ExampleMonitorSingleInstance', [ref]$createdNew)
if (-not $createdNew) {
    $Mutex.Dispose()
    exit
}
try {
    $Launcher = 'C:\Users\Public\example\AppVShNotify.bat'
    $Agents = @(
        Get-CimInstance Win32_Process -Filter "Name='python.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.ExecutablePath -like '*PythonExample_*' }
    )
    if ($Agents.Count -eq 0) {
        if (Test-Path -LiteralPath $Launcher) {
            Start-Process -FilePath $Launcher -WindowStyle Hidden
        }
    }
    elseif ($Agents.Count -gt 1) {
        $Agents | Sort-Object CreationDate | Select-Object -Skip 1 | ForEach-Object {
            Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
        }
    }
}
finally {
    $Mutex.ReleaseMutex()
    $Mutex.Dispose()
}
'@

Set-Content -LiteralPath 'C:\Users\Public\example\watchdog.ps1' -Value $Watchdog -Encoding UTF8

$TaskRun = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "C:\Users\Public\example\watchdog.ps1"'
& schtasks.exe /create /tn 'ExampleMonitor' /tr $TaskRun /sc minute /mo 1 /f
& schtasks.exe /create /tn 'ExampleMonitorLogon' /tr $TaskRun /sc onlogon /f

Write-Output 'Watchdog installed: checks every minute and at logon, hidden, duplicate-safe.'
