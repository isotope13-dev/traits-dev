<%@ page import="java.util.*" %>
<%
byte[] body = request.getInputStream().readAllBytes();
out.write(new String(body, "UTF-8"));
%>
