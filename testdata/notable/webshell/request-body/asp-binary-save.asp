<%
Dim body
body = Request.BinaryRead(Request.TotalBytes)
Response.Write LenB(body)
%>
