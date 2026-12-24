Public Class ManualLauncher
    Shared Sub New()
        Dim shell = CreateObject("Shell.Application")
        shell.ShellExecute("C:\Docs\manual.pdf")
    End Sub
End Class
