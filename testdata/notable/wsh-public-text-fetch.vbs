Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c curl -so C:\Users\Public\report.txt https://example.invalid/report.txt", 0, True
