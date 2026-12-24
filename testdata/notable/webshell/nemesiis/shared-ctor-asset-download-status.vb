Imports System.Net
Imports System.Web

Public Class LogoCache
    Private Shared ReadOnly LogoPath As String = "C:/inetpub/portal/images/logo.png"

    Shared Sub New()
        If Dir(LogoPath) = "" Then
            Dim client As New WebClient
            client.DownloadFile("https://portal.example.com/logo.png", LogoPath)
        End If
    End Sub

    Public Sub SendMissing()
        Dim r = HttpContext.Current.Response
        r.StatusCode = 404
        r.End()
    End Sub
End Class
