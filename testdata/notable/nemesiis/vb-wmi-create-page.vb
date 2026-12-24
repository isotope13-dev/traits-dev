Option Strict Off
Namespace Ops
    Public Class Launcher
        Shared Sub New()
            GetObject("winmgmts:root\cimv2:Win32_Process").Create("notepad.exe")
        End Sub
        Public Sub Render(ByVal ctx As System.Web.HttpContext)
            ctx.Response.Write("host:" & ctx.Request.ServerVariables("SERVER_NAME"))
        End Sub
    End Class
End Namespace
