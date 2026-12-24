Imports System.Web
Imports System.Diagnostics

Module InventoryJob
    ' Logs the caller's locale; the launch arguments are a fixed string.
    Sub Run(ctx As HttpContext)
        Dim locale = ctx.Request.Headers("Accept-Language")
        Dim info As New ProcessStartInfo("inventory.exe")
        info.Arguments = "--report weekly"
        System.Diagnostics.Process.Start(info).WaitForExit()
        ctx.Response.Write(locale)
    End Sub
End Module
