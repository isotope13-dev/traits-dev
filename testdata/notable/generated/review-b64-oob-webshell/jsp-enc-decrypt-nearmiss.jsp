<%@ page contentType="text/plain" import="java.io.*,java.util.*,javax.crypto.*,javax.crypto.spec.*" %><%!
private static String readBody(javax.servlet.http.HttpServletRequest req) throws Exception {
    BufferedReader br = req.getReader();
    return br.readLine();
}
%><%
Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
c.init(Cipher.DECRYPT_MODE, new SecretKeySpec(new byte[16], "AES"), new GCMParameterSpec(128, new byte[12]));
String payload = new String(c.doFinal(Base64.getDecoder().decode(readBody(request))), "UTF-8");
out.print(payload.length());
%>
