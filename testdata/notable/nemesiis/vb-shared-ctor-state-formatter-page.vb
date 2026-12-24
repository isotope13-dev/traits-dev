Imports System.Web
Imports System.Web.UI

Public Class SavedFilterPage
    Private Shared ReadOnly Formatter As LosFormatter

    Shared Sub New()
        Formatter = New LosFormatter()
    End Sub

    Public Sub ShowFilter()
        Dim saved = HttpContext.Current.Request.Form("filter")
        Dim state = Formatter.Deserialize(saved)
        HttpContext.Current.Response.Write(state.ToString() & " for " & Environment.UserName)
    End Sub
End Class
