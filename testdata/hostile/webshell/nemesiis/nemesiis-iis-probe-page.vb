:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Write("NEMESIIS-R")
r.Write("CE:")
r.Write(System.Environment.MachineName)
r.Headers("X-NemesIIS")="aab4a462"
r.Flush
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf