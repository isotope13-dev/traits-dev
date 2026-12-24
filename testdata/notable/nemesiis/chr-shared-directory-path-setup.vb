Module Setup
Sub Main()
Dim dir As String = "C:" & Chr(47) & "Users" & Chr(47) & "Public" & Chr(47) & "Setup"
Dim cfg As String = System.IO.Path.Combine(dir, "settings.ini")
End Sub
End Module
