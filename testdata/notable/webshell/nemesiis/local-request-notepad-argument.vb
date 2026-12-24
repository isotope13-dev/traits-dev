Imports System.Web
Imports System.Diagnostics
Module Viewer
    Sub Show()
        Dim name = HttpContext.Current.Request.QueryString("name")
        Process.Start("notepad.exe", name)
    End Sub
End Module
