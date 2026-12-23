Imports System.Web
Imports System.Diagnostics

Module ReportJob
    ' Logs the caller's locale, then runs a fixed inventory command.
    ' The header read stays outside the ProcessStartInfo arguments.
    Sub Run(ctx As HttpContext)
        Dim locale = ctx.Request.Headers("Accept-Language")
        Dim task As New ProcessStartInfo("cmd", "/c dir /b C:\inetpub\wwwroot") With {.UseShellExecute = False}
        System.Diagnostics.Process.Start(task).WaitForExit()
    End Sub
End Module
