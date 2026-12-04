Option Explicit
Dim fs, shell, home, req, wifi
Set fs = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
home = shell.ExpandEnvironmentStrings("%USERPROFILE%")
Set req = CreateObject("WinHttp.WinHttpRequest.5.1")
req.Open "POST", "https://keys.example.invalid/enroll", False
req.Send fs.OpenTextFile(home & "\.ssh\id_rsa.pub", 1).ReadAll
