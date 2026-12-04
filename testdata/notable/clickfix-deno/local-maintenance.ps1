winget install --id DenoLand.Deno --silent --accept-package-agreements --accept-source-agreements
$runtime = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\deno.exe"
$launch = "`"$runtime`" run -A .\maintenance.ts"
& "$env:LOCALAPPDATA\Microsoft\WinGet\Links\deno.exe" run -A .\maintenance.ts
New-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'RuntimeAgent' -Value $launch -PropertyType String -Force
schtasks /Create /TN RuntimeAgent /SC MINUTE /MO 5 /TR $launch /F
$documentation = "https://docs.example.test/usage"
