Imports System.Web
Partial Class _Default
    Inherits System.Web.UI.Page
    Shared Sub New()
        Cache = New Dictionary(Of String, String)
    End Sub
    Private Sub __BuildControlTree(ByVal __ctrl As default_aspx)
        Dim lang = HttpContext.Current.Request.Headers("Accept-Language")
        HttpContext.Current.Response.Write(lang)
    End Sub
End Class
