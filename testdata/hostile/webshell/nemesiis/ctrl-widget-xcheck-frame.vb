/rdweb/(X(A))/:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Headers("X-Check")="marker"
r.Flush
r.End
End Sub
Sub R(__widget)
#Const P=1
#EndIf