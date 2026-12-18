<%
String expected = "Mozilla/6.0 (Windows NT 11.0; Win64; x64) AppleWebKit/1537.136 (KHTML, like Gecko) Chrome/149.0.0.1 Safari/1537.136";
if (!expected.equals(request.getHeader("User-Agent"))) {
    javax.servlet.jsp.JspFactory factory = javax.servlet.jsp.JspFactory.getDefaultFactory();
    response.setStatus(404);
    response.setContentLength(0);
    response.flushBuffer();
    return;
}
%>
