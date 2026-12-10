Option Strict Off
Namespace Diagnostics
    Public Class health
        Public Sub Render(ByVal ctx As System.Web.HttpContext)
            ctx.Response.Headers("X-NemesIIS") = "enabled"
            ctx.Response.Write("ok")
        End Sub
    End Class
End Namespace
