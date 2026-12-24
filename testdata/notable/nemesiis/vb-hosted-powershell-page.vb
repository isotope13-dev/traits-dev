Imports System.Management.Automation

#Const P=1
Public Class ServiceStatusPage
    Inherits System.Web.UI.Page

    ' Runs one fixed inventory command; the request selects nothing.
    Private Shared ReadOnly Started As Date = Date.Now

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Using host = PowerShell.Create()
            host.AddCommand("Get-Service").AddParameter("Name", "W3SVC")
            StatusGrid.DataSource = host.Invoke()
            StatusGrid.DataBind()
        End Using
    End Sub
End Class
