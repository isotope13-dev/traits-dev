Imports System.CodeDom.Compiler
Imports System.Net
Module M
 Sub Main()
  Dim wc As New WebClient()
  Dim code As String = wc.DownloadString("https://cdn.acme-files.com/s.vb")
  Dim local As String = IO.File.ReadAllText("plugin.vb")
  Dim prov = CodeDomProvider.CreateProvider("VisualBasic")
  Dim opts As New CompilerParameters()
  opts.GenerateExecutable = True
  opts.OutputAssembly = IO.Path.Combine(IO.Path.GetTempPath(), "helper.exe")
  prov.CompileAssemblyFromSource(opts, local)
  Process.Start(opts.OutputAssembly)
 End Sub
End Module
