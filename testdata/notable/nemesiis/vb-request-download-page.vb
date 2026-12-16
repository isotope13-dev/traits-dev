Imports System.IO
Imports System.Web

Public Class DownloadPage
    Inherits System.Web.UI.Page

    Shared Sub New()
    End Sub

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim h = HttpContext.Current
        h.Response.ContentType = "text/plain"
        h.Response.Write(File.ReadAllText(h.Request("doc")))
        h.Response.End()
    End Sub
End Class
