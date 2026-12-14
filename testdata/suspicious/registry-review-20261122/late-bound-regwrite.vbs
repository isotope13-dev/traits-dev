Dim shell
Set shell = CreateObject("WScript.Shell")
CallByName shell, "RegWrite", VbMethod, "HKCU\Software\Example\Run", "agent", "C:\Windows\agent.exe"
