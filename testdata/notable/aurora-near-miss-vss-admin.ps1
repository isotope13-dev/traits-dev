# Windows Shadow Copy & Hyper-V health check
vssadmin list shadows
vssadmin resize shadowstorage /for=C: /on=C: /maxsize=10GB
Get-Process -Name vmwp.exe -ErrorAction SilentlyContinue | Select-Object Id, ProcessName
