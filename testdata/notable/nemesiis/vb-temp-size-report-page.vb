Imports System.IO
Imports System.Web

Public Class CacheStatusPage
    Inherits System.Web.UI.Page

    Shared Sub New()
    End Sub

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim f = "C:" & Chr(92) & "Windows" & Chr(92) & "Temp" & Chr(92) & "report-cache.txt"
        Dim r = HttpContext.Current.Response
        Dim i As New System.IO.FileInfo(f)
        If i.Exists Then
            r.Write("size=" & i.Length)
        End If
        r.End()
    End Sub
End Class
