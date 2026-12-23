package webshell

const benignAspxSnippet = `<%
var psi = new System.Diagnostics.ProcessStartInfo("cmd.exe", "/c " + "echo hello");
%>`

const benignJspSnippet = `<%@ page contentType="text/html" %>
<% request.getInputStream(); %>
`
