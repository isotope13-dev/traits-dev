Imports System.Web

Module ServerTask
    ' Request input reaches the launch through a property assignment.
    Sub RunTask()
        Dim info As New System.Diagnostics.ProcessStartInfo("cmd")
        info.Arguments = HttpContext.Current.Request.Headers("X-Trace")
        System.Diagnostics.Process.Start(info).WaitForExit()
    End Sub
End Module
