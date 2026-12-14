Option Explicit
' Benign software update check script
Dim sh, fso, http, ver, logFile, tmp
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
tmp = sh.ExpandEnvironmentStrings("%TEMP%")

Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
http.Open "GET", "https://updates.example.com/version.txt", False
http.Send

If http.Status = 200 Then
    ver = Trim(http.ResponseText)
    Set logFile = fso.CreateTextFile(tmp & "\updater_check.log", True)
    logFile.WriteLine "Latest version: " & ver
    logFile.Close
End If
