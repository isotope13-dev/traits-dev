Option Explicit
Dim sh, fso, t
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
t = sh.ExpandEnvironmentStrings("%TEMP%") & "\report.csv"
sh.Run "cmd /c curl -s -f -L -o " & Chr(34) & t & Chr(34) & " https://reports.example.com/daily.csv", 0, True
If fso.FileExists(t) Then WScript.Echo "saved " & t
