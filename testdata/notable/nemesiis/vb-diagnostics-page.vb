Imports System.Web
Public Class Diagnostics
    Shared Sub New()
    End Sub
    Public Sub Render()
        Dim r = HttpContext.Current.Response
        r.Write(Environment.OSVersion.ToString())
        r.Write(Process.GetProcesses().Length.ToString())
        r.Write(Environment.GetEnvironmentVariables().Count.ToString())
    End Sub
End Class
