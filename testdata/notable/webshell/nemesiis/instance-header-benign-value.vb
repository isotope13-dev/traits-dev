Imports System.Web
Partial Class _Health
    Inherits System.Web.UI.Page
    Shared Sub New()
        Dim r = HttpContext.Current.Response
        r.Headers("X-Instance-Id") = "prod-web-03"
    End Sub
    Private Sub __BuildControlTree(ByVal __ctrl As default_aspx)
        HttpContext.Current.Response.Write("ok")
    End Sub
End Class
