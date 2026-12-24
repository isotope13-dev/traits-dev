# Reads an IFEO key and removes its Debugger value; sets nothing
$IFEO = 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\msedge.exe'
Get-ItemProperty $IFEO
Remove-ItemProperty $IFEO 'Debugger' -Force
