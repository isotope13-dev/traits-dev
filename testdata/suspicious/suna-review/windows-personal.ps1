Add-Type -AssemblyName System.Windows.Forms, System.Drawing
function Shot($name) {
  $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
  [System.Drawing.Graphics]::FromImage($bmp).CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size)
  $bmp.Save("$env:EV\$name.png")
}
$lib = Join-Path $env:RUNNER_TEMP "library"; New-Item -ItemType Directory -Force $lib | Out-Null
$env:KORTIX_CAPTURE_DIR = $lib
$exe = (Resolve-Path "target\release\kortix-capture.exe").Path
# Plant a legacy install (an old Run key and an old scheduled task): the app removes them.
reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v "Kortix Capture tray" /d "C:\Old\Kortix\kortix-tray.exe" /f | Out-Null
schtasks /Create /TN "Kortix Capture tray" /TR "C:\Old\Kortix\kortix-tray.exe" /SC ONLOGON /F | Out-Null
Start-Process $exe -ArgumentList "app" -RedirectStandardError "$env:EV\app.log" -WindowStyle Hidden
$t0 = Get-Date
while (-not (Test-Path "$lib\ui.lock") -and ((Get-Date) - $t0).TotalSeconds -lt 90) { Start-Sleep 1 }
"ui.lock: $(Test-Path "$lib\ui.lock")" | Tee-Object "$env:EV\window.txt"
$t0 = Get-Date
while (-not (Test-Path "$lib\tray.lock") -and ((Get-Date) - $t0).TotalSeconds -lt 90) { Start-Sleep 1 }
"tray.lock: $(Test-Path "$lib\tray.lock")" | Tee-Object "$env:EV\tray-log.txt"
"run key left: $(reg query 'HKCU\Software\Microsoft\Windows\CurrentVersion\Run' | Select-String -SimpleMatch 'Kortix Capture tray' -Quiet)" | Tee-Object "$env:EV\legacy-after.txt"
schtasks /Query /TN "Kortix Capture tray" 2>$null | Out-Null
"task left: $($LASTEXITCODE -eq 0)" | Tee-Object -Append "$env:EV\legacy-after.txt"
& $exe --json onboard --status | Set-Content "$env:EV\onboarding-status-install.json"
Start-Sleep 8
Shot "onboarding-connect"
# Sign in from onboarding: approved 10 s after the code appears. Sync turns on by itself.
$login = Start-Process $exe -ArgumentList "login --no-browser --issuer http://127.0.0.1:8787" -PassThru -WindowStyle Hidden -RedirectStandardOutput "$env:EV\signin.txt" -RedirectStandardError "$env:EV\signin.err.txt"
$t0 = Get-Date
while (-not ((Test-Path "$lib\connect.json") -and (Select-String -Path "$lib\connect.json" -Pattern "user_code" -Quiet)) -and ((Get-Date) - $t0).TotalSeconds -lt 40) { Start-Sleep 1 }
Start-Sleep 3
Copy-Item "$lib\connect.json" "$env:EV\connect-waiting.json" -ErrorAction SilentlyContinue
Shot "onboarding-waiting"
$null = $login.WaitForExit(90000)
Start-Sleep 6
Shot "onboarding-done"
& $exe --json sync status | Set-Content "$env:EV\sync-after.json"
& $exe --json onboard --status | Set-Content "$env:EV\onboarding-status-signedin.json"
# The window is a guest: closing it leaves the recorder and the service alone.
function Procs($pattern) { Get-CimInstance Win32_Process -Filter "Name='kortix-capture.exe'" | Where-Object { $_.CommandLine -match $pattern } }
$rec0 = @(Procs "record").ProcessId
"recorder before: $($rec0 -join ',')" | Tee-Object "$env:EV\guest.txt"
Procs " ui(\s|$)" | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
Start-Sleep 20
$rec1 = @(Procs "record").ProcessId
"recorder after closing the window: $($rec1 -join ',')" | Tee-Object -Append "$env:EV\guest.txt"
"window processes left: $(@(Procs ' ui(\s|$)').Count)" | Tee-Object -Append "$env:EV\guest.txt"
# The taskbar shows no Kortix button while no window is open.
"windows with a title: $(@(Get-Process kortix-capture -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowTitle }).Count)" | Tee-Object -Append "$env:EV\guest.txt"
# Sign out, skip onboarding, open the app again: the timeline, no onboarding.
& $exe --json sync sign-out | Set-Content "$env:EV\signout.json"
& $exe --json onboard --status | Set-Content "$env:EV\onboarding-status-signedout.json"
& $exe --json onboard --skip | Set-Content "$env:EV\onboarding-status-skipped.json"
Start-Process $exe -ArgumentList "open","kortix-capture://timeline" -WindowStyle Hidden; Start-Sleep 10
Shot "launch-timeline"
Start-Process $exe -ArgumentList "open","kortix-capture://settings" -WindowStyle Hidden; Start-Sleep 5
Shot "settings"
Start-Process $exe -ArgumentList "open","kortix-capture://settings?sync=s3" -WindowStyle Hidden; Start-Sleep 5
Shot "settings-sync-s3"
Get-Process kortix-capture -ErrorAction SilentlyContinue | Select-Object Id, MainWindowTitle | Format-Table | Out-String | Tee-Object "$env:EV\processes.txt"
