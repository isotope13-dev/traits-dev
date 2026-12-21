Option Strict Off
Namespace Diagnostics
    Public Class correlation
        Public Sub Render(ByVal ctx As System.Web.HttpContext)
            Dim id = ctx.Request.Headers("X-C")
            ctx.Response.Write("trace:" & id)
        End Sub
    End Class
End Namespace
