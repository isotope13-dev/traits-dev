<%@ Page Language="C#" %>
<%
// Synthetic near miss: decodes a request field and writes its length; no load.
String token = Request.Params["token"];
byte[] raw = Convert.FromBase64String(token);
Response.Write(raw.Length);
%>
