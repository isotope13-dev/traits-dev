<%@ Page Language="C#" %>
<%--
var ff = typeof(System.Web.HttpRuntime).GetField("s_autogenKeys", BindingFlags.NonPublic | BindingFlags.Static);
Response.Write(ff);
--%>
<%
// var ff = typeof(System.Web.HttpRuntime).GetField("s_autogenKeys", BindingFlags.NonPublic | BindingFlags.Static);
Response.Write("Health check OK");
%>
