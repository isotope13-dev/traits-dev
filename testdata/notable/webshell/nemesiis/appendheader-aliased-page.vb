Imports System.Web
Partial Class _Build
    Inherits System.Web.UI.Page
    Private Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs)
        Dim r = HttpContext.Current.Response
        r.AppendHeader("X-Build-Id", "2041-rc3")
        r.Write("build ok")
    End Sub
End Class
