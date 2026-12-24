Imports System.Configuration
Imports System.IO
Imports System.Web

Public Class ReportIndex
    Private Shared ReadOnly Source As String

    Shared Sub New()
        Source = ConfigurationManager.ConnectionStrings("Reports").ConnectionString
    End Sub

    Public Sub ListReports()
        Dim names = Directory.GetFiles("C:/inetpub/portal/reports", "*.pdf")
        HttpContext.Current.Response.Write(names.Length & " reports")
    End Sub
End Class
