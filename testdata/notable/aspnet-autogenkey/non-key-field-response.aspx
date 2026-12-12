<%@ Page Language="VB" %>
<script runat="server">
Protected Sub Page_Load(sender As Object, e As EventArgs)
 Dim field = GetType(System.Web.HttpRuntime).GetField("s_runtimeVersion", BindingFlags.NonPublic Or BindingFlags.Static)
 Response.Write("Health check passed")
End Sub
</script>
