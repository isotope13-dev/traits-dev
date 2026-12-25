Imports System.Management.Automation
Imports System.Web

Public Class DiagnosticsPage
    Inherits System.Web.UI.Page

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim ps = PowerShell.Create()
        ps.AddScript("Get-Date -Format o")
        Dim res = ps.Invoke()
        Dim r = HttpContext.Current.Response
        r.TransmitFile(Server.MapPath("~/docs/status.txt"))
        r.End()
    End Sub
End Class
