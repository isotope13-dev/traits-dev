On Error Resume Next
Set fso = CreateObject("Scripting.FileSystemObject")
tmp = fso.GetSpecialFolder(2).Path
scr = tmp & "\cleanup.ps1"
Set sf = fso.CreateTextFile(scr, True)
sf.WriteLine "$logs=Join-Path $env:TEMP 'applogs'"
sf.WriteLine "Get-ChildItem $logs -Filter *.log | Where-Object {$_.LastWriteTime -lt (Get-Date).AddDays(-7)} | Remove-Item"
sf.WriteLine "try{Start-Process $env:SystemRoot\notepad.exe}catch{}"
sf.Close
Set sh = CreateObject("WScript.Shell")
sh.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File " & scr, 0, False
