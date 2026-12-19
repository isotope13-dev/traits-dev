Set sh = CreateObject("WScript.Shell")
sh.Run "bitsadmin /transfer j /download /priority high https://example.invalid/setup.msi C:\Deploy\setup.msi", 1, True
sh.Run "msiexec /i C:\Deploy\setup.msi", 1, True
