Imports System
Imports System.Web

Public Class ReportArchivePage
    Inherits System.Web.UI.Page

    Private Declare Auto Function OpenDocument Lib "shell32.dll" Alias "ShellExecute" (h As IntPtr, op As String, f As String, p As String, d As String, s As Integer) As IntPtr

    Shared Sub New()
        System.IO.File.Copy("C:/Reports/daily.csv", "C:/Reports/Archive/daily.csv", True)
    End Sub
End Class
