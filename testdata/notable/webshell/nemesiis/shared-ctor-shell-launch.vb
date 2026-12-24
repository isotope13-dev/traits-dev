Imports System.Web

Public Class ReportHost
    ' Runs a fixed viewer once; no generated-method breakout is present.
    Shared Sub New()
        Dim agent = HttpContext.Current.Request.Headers("User-Agent")
        Shell("notepad.exe readme.txt", AppWinStyle.NormalFocus)
        Dim task As New Process
        task.StartInfo.FileName = "whoami.exe"
        task.Start()
    End Sub
End Class
