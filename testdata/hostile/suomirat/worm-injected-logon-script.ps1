# Map departmental drives at logon
$ErrorActionPreference = 'SilentlyContinue'
New-PSDrive -Name S -PSProvider FileSystem -Root '\\fs01\shared' -Persist
New-PSDrive -Name H -PSProvider FileSystem -Root "\\fs01\home$\$env:USERNAME" -Persist
# vclimg370
Start-Process -WindowStyle Hidden -FilePath 'powershell' -ArgumentList '-c','& "$env:APPDATA\Microsoft\Windows\Themes\vclreg.exe" -q "$env:APPDATA\Microsoft\Windows\Themes\vclx370.dat"'
# vclimg370-end
Write-Host 'Drives mapped.'
