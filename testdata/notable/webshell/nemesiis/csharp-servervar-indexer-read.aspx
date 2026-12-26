<%@ Page Language="C#" %>
<script runat="server">
protected void Page_Load(object sender, EventArgs e) {
  string h = Request.ServerVariables["HTTP_X_CMD"];
  Response.Write(h == null ? "0" : h.Length.ToString());
}
</script>
