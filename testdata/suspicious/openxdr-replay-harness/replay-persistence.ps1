# OpenXDR Windows detection replay (agent + server online, run as administrator):
#   powershell -NoProfile -ExecutionPolicy Bypass -File validation/replay/windows.ps1
# Each step uses a harmless payload; the artifacts are removed afterwards.

function Mark($text) { Write-Output "== $text" }

Mark 'T1059.001 powershell -NoP -W Hidden -File (file missing, process starts only)'
powershell.exe -NoP -NonI -W Hidden -Exec Bypass -File evil.ps1

Mark 'persistence points: service and scheduled task'
sc.exe create atomic binPath= "C:\evil.exe"
schtasks /create /tn atomic /tr "C:\evil.exe" /sc onstart /f
Start-Sleep -Seconds 45

Mark 'T1070 remove persistence points'
sc.exe delete atomic
schtasks /delete /tn atomic /f
Mark 'replay complete'
