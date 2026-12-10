using System;
using System.Web;
using System.Configuration;
using System.Web.Configuration;
public partial class health_aspx : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        var mk = (MachineKeySection)ConfigurationManager.GetSection("system.web/machineKey");
        // Report only algorithm names for a config audit; never emit key material.
        Response.Headers["X-Validation-Alg"] = mk.Validation.ToString();
        Response.Headers["X-Decryption-Alg"] = mk.Decryption.ToString();
        Response.Write("ok");
    }
}
