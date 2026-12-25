Imports System.IO
Imports System.Web

Public Class SpaceReportPage
    Inherits System.Web.UI.Page

    Sub New()
    End Sub

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim f = Environ("TEMP") & "\report-cache.txt"
        Dim r = HttpContext.Current.Response
        Dim i As New System.IO.FileInfo(f)
        If i.Exists Then
            r.Write("size=" & i.Length)
        End If
        r.End()
    End Sub
End Class
