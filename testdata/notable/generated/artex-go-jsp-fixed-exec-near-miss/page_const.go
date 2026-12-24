package payloadlab

// Fixed-command status page: the parameter is read for a label only, and the
// exec runs a constant command rather than the request value.
const statusPage = `<%@ page import="java.io.*" %><%
String mode = request.getParameter("mode");
Process p = Runtime.getRuntime().exec("uptime");
%>`
