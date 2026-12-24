Public Class ReportPage
    Inherits System.Web.UI.Page

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim q = HttpContext.Current.Request
        Dim title As String = q.Headers("X-Report-Title")
        System.Diagnostics.Process.Start(New System.Diagnostics.ProcessStartInfo("cmd", "/c build-report.cmd"))
        Response.Write(Server.HtmlEncode(title))
    End Sub
End Class
