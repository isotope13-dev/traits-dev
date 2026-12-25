Imports System.IO
Imports System.Web

Public Class AgentStatusPage
    Inherits System.Web.UI.Page

    Shared Sub New()
    End Sub

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim f = "C:\Windows\Temp\report-cache.bin"
        Dim r = HttpContext.Current.Response
        Dim title As String
        title = HttpContext.Current.Request.QueryString("title")
        r.Write(HttpUtility.HtmlEncode(title))
        r.Write("version=" & System.Diagnostics.FileVersionInfo.GetVersionInfo(f).FileVersion)
        r.Write("updated=" & System.IO.File.GetLastWriteTime(f))
        r.Write("sha256=" & BitConverter.ToString(SHA256.Create().ComputeHash(File.ReadAllBytes(f))))
        r.Write("running=" & System.Diagnostics.Process.GetProcessesByName("reportagent").Length)
        r.End()
    End Sub
End Class
