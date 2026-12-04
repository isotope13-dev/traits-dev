$ErrorActionPreference = 'Continue'

$WatchdogPath = 'C:\Users\Public\example\watchdog_user.ps1'
$Watchdog = @'
$createdNew = $false
$Mutex = New-Object System.Threading.Mutex($true, 'ExampleMonitorSingleInstance', [ref]$createdNew)
if (-not $createdNew) { $Mutex.Dispose(); exit }
try {
    while ($true) {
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
        Start-Sleep -Seconds 20
    }
}
finally {
    $Mutex.ReleaseMutex()
    $Mutex.Dispose()
}
'@

Set-Content -LiteralPath $WatchdogPath -Value $Watchdog -Encoding UTF8

$Startup = [Environment]::GetFolderPath('Startup')
$VbsPath = Join-Path $Startup 'ExampleMonitor.vbs'
$Vbs = 'CreateObject("Wscript.Shell").Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""C:\Users\Public\example\watchdog_user.ps1""", 0, False'
Set-Content -LiteralPath $VbsPath -Value $Vbs -Encoding ASCII

Start-Process -FilePath 'powershell.exe' -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-WindowStyle','Hidden','-File',$WatchdogPath -WindowStyle Hidden
Write-Output 'User-mode watchdog installed and started. No administrator rights required.'
