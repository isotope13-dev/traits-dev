using System;
using System.CodeDom.Compiler;
using System.Web;
using Microsoft.CSharp;
public class Handler : IHttpHandler {
    public bool IsReusable { get { return false; } }
    public void ProcessRequest(HttpContext context) {
        var provider = new CSharpCodeProvider();
        var prm = new CompilerParameters();
        CompilerResults r = provider.CompileAssemblyFromSource(prm, "class A{}");
        context.Response.Write(r.Errors.Count);
    }
}
