Imports System.IO
Imports System.Web

Public Class ReportPage
    Inherits System.Web.UI.Page

    Shared Sub New()
    End Sub

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim r = HttpContext.Current.Response
        r.ContentType = "text/plain"
        r.Write(System.IO.File.ReadAllText(System.IO.Path.GetTempPath() & "report-cache.txt"))
        r.End()
    End Sub
End Class
