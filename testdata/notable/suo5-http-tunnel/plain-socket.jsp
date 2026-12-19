<%@ page import="java.net.*" %>
<%
  Socket s = new Socket();
  s.connect(new InetSocketAddress("127.0.0.1", 8080), 1000);
%>
