Option Strict Off
Public Class Maintenance
    Public Sub Render()
        Dim r = HttpContext.Current.Response
        r.Write("Down for maintenance")
        r.End
    End Sub
End Class
