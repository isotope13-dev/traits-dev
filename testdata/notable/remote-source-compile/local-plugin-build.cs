using System; using System.CodeDom.Compiler; using System.Diagnostics; using System.IO; using System.Net.Http;
class PluginBuild {
 static async System.Threading.Tasks.Task Main(string[] a) {
  var http = new HttpClient();
  string latest = await http.GetStringAsync("https://updates.acme-tools.com/version.txt");
  Console.WriteLine("Latest " + latest);
  string code = File.ReadAllText(a[0]);
  var prov = CodeDomProvider.CreateProvider("CSharp");
  var opts = new CompilerParameters { GenerateExecutable = true, OutputAssembly = Path.Combine(Path.GetTempPath(), "plugin.exe") };
  prov.CompileAssemblyFromSource(opts, code);
  Process.Start(new ProcessStartInfo(opts.OutputAssembly) { WindowStyle = ProcessWindowStyle.Hidden });
 }
}
