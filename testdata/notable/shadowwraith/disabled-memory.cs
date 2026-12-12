using Microsoft.CSharp;
using System.CodeDom.Compiler;
class LocalCompiler {
  public void Build(string input) {
    var settings = new CompilerParameters();
    settings.GenerateInMemory = false;
    using (var compiler = new CSharpCodeProvider()) {
      compiler.CompileAssemblyFromSource(settings, input);
    }
  }
}
