Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c findstr /i ""tag_name"" C:\data\api.json >%TEMP%\tag.txt", 0, True
