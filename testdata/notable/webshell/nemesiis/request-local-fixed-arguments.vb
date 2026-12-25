Public Class ReportPage
  Inherits System.Web.UI.Page
  Protected Sub Page_Load(sender As Object, e As EventArgs)
    Dim c = Request.Headers("X-Report-Id")
    Dim p As New System.Diagnostics.Process
    p.StartInfo.FileName = "cmd"
    p.StartInfo.Arguments = "/c ver"
    p.Start()
    Response.Write(Server.HtmlEncode(c))
  End Sub
End Class
