Set wmi = GetObject("winmgmts:\\.\root\cimv2")
For Each item In wmi.ExecQuery("SELECT InstallDate FROM Win32_OperatingSystem")
    installed = item.InstallDate
Next
age = DateDiff("d", installed, Now)
If age < 10 Then
    WScript.Quit 0
End If
WScript.Echo age
