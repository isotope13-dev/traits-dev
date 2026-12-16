<%@ Page Language="C#" %>
<%@ Import Namespace="System.Net" %>
<script runat="server">
protected void Page_Load(object sender, EventArgs e)
{
    string json;
    using (WebClient wc = new WebClient()) { json = wc.DownloadString("https://api.example.com/rates"); }
    Response.Write(json);
}
</script>
