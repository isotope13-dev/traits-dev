<%@ Page Language="C#" %>
<script runat="server">
void Page_Load(object sender, EventArgs e) {
  string v = Request.Headers["X-C"];
  Response.Write(v == null ? "0" : v.Length.ToString());
}
</script>
