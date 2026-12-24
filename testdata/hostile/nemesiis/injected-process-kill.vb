:",1)
#If P=0
End Sub
Shared Sub New
For Each p In System.Diagnostics.Process.GetProcessesByName("agent")
p.Kill()
Next
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
