Option Explicit
Dim sh, fso, q, xmlPath
Set sh  = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
q = Chr(34)
xmlPath = "C:\Program Files\Contoso\Agent\maint-task.xml"
If fso.FileExists(xmlPath) Then
    sh.Run "schtasks /Create /TN " & q & "Contoso Maintenance" & q & _
           " /XML " & q & xmlPath & q & " /F", 0, True
End If
