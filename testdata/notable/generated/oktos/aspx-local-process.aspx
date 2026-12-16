<%@ Page Language="C#" %>
<%@ Import Namespace="System.Diagnostics" %>
<script runat="server">
protected void Page_Load(object sender, EventArgs e)
{
    var psi = new ProcessStartInfo("C:\\Tools\\report.exe");
    psi.UseShellExecute = false;
    Process.Start(psi);
}
</script>
