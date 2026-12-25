Imports System.IO
Imports System.Web

Public Class AppDataHealthPage
    Inherits System.Web.UI.Page

    Shared Sub New()
    End Sub

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim d = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData), "cache")
        Dim r = HttpContext.Current.Response
        If Directory.Exists(d) Then
            r.Write("ok")
        End If
        r.End()
    End Sub
End Class
