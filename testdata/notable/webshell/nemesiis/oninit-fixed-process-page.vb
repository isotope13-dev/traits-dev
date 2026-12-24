Imports System.Diagnostics
Partial Class StatusPage
  Inherits System.Web.UI.Page
  Protected Overrides Sub OnInit(e As EventArgs)
    MyBase.OnInit(e)
    Dim tag = Request.Headers("X-Request-Id")
    lblTag.Text = Server.HtmlEncode(tag)
    Process.Start("hostname.exe")
  End Sub
End Class
