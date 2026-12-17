' Fixture: provisioning steps wrapped in a never-true branch so nothing runs.
' Account name and password are placeholders.
Dim WSHShell
Set WSHShell = WScript.CreateObject("WScript.Shell")
If False Then
    WSHShell.Run "net user fixtureuser Passw0rd-placeholder /add /y", 0
    WSHShell.Run "net localgroup administrators fixtureuser /add", 0
    WSHShell.RegWrite "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon\AutoAdminLogon", "1"
    WSHShell.RegWrite "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon\DefaultUserName", "fixtureuser"
End If
