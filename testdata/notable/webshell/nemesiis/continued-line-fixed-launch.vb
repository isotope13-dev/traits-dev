Imports System.Web
Imports System.Diagnostics

Module InventoryJob
    ' The launch arguments are fixed. The header is read by the next statement.
    Sub Run(ctx As HttpContext)
        Dim task As New ProcessStartInfo("cmd", _
            "/c dir /b C:\inetpub\wwwroot")
        Dim locale = ctx.Request.Headers("Accept-Language")
        Process.Start("C:\Windows\System32\cmd.exe", "/c ver")
        Dim agent = ctx.Request.UserAgent
    End Sub
End Module
